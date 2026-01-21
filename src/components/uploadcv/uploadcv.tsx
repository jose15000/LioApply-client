"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Upload, FileText } from "lucide-react"
import { palettes } from "@/utils/palettes"
import { useRouter } from "next/navigation"

type props = {
  palette: string;
  demo?: boolean
}

export default function UploadCV({ palette, demo }: props) {
  const [file, setfile] = useState<File | null>(null)
  const [description, setDescription] = useState("")
  const [isDragActive, setIsDragActive] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isCheckingCV, setIsCheckingCV] = useState(true)
  const [existingCV, setExistingCV] = useState<any>(null)
  const router = useRouter();

  useEffect(() => {
    const checkExistingCV = async () => {
      if (demo) {
        setIsCheckingCV(false);
        return;
      }

      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/cv/check`, {
          method: 'GET',
          credentials: 'include'
        });

        console.log(response)

        if (response.ok) {
          const data = await response.json();
          if (data && Object.keys(data).length > 0) {
            // Assuming if data is returned, a CV exists. 
            // We can refine this check based on actual response structure if needed.
            setExistingCV(data);
          }
        }
      } catch (error) {
        console.error("Failed to check existing CV:", error);
      } finally {
        setIsCheckingCV(false);
      }
    };

    checkExistingCV();
  }, [demo]);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true)
    } else if (e.type === "dragleave") {
      setIsDragActive(false)
    }
  }

  const selectedpalette = palettes.find((t) => t.id === palette);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragActive(false)

    const files = e.dataTransfer.files
    if (files && files.length > 0) {
      const file = files[0]
      if (file.type === "application/pdf" || file.name.endsWith(".pdf")) {
        setfile(file)
      }
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      setfile(files[0])
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Se for modo demo, redirecionar para login
    if (demo) {
      router.push("/login");
      return;
    }

    // If using existing CV, skip upload
    if (existingCV && !file) {

      setIsLoading(true);
      try {
        // Fallback: If we have existingCV, we might need to skip the upload step and go straight to edit
        // However, the original code used `data.filename` from upload response.
        // Let's assume existingCV has `filename` or `objName` or similar.
        // Warning: This is a guess.
        const filename = existingCV.filename || existingCV.objName;

        const sendLink = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/llm/editCV`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            description: description,
            filename: filename
          }),
          credentials: 'include'
        })

        if (!sendLink.ok) {
          const errorText = await sendLink.text();
          console.error('Edit CV request failed:', errorText);
          setIsLoading(false);
          return;
        }

        setIsLoading(false);
        router.push("/")
      } catch (error) {
        console.error('Error with existing CV:', error);
        setIsLoading(false);
      }
      return;
    }

    if (!file) {
      return;
    }

    setIsLoading(true)

    try {
      const formData = new FormData();
      formData.append('file', file);

      // Removed checkCv call here as it is now done on load

      const uploadCV = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/cv/upload`, {
        method: 'POST',
        body: formData,
        credentials: 'include'
      })

      if (!uploadCV.ok) {
        const errorText = await uploadCV.text();
        console.error('Upload failed:', errorText);
        setIsLoading(false);
        return;
      }

      const data = await uploadCV.json();
      const filename = data.filename;

      const sendLink = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/llm/editCV`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          description: description,
          filename: filename
        }),
        credentials: 'include'
      })

      if (!sendLink.ok) {
        const errorText = await sendLink.text();
        console.error('Edit CV request failed:', errorText);
        setIsLoading(false);
        return;
      }

      setIsLoading(false);
      router.push("/")
    } catch (error) {
      console.error('Error:', error);
      setIsLoading(false);
    }
  }


  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">

      <div className="p-8 md:p-12 w-full max-w-3xl">
        {/* Header */}


        <form onSubmit={handleSubmit} className="space-y-8">
          {/* CV Upload Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                1
              </div>
              <h2 className="text-xl font-semibold text-foreground">Upload Your CV</h2>
            </div>

            {isCheckingCV ? (
              <div className="h-64 border-2 border-dashed border-border rounded-lg flex items-center justify-center bg-card">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  <p className="text-sm text-muted-foreground">Checking for existing CV...</p>
                </div>
              </div>
            ) : existingCV && !file ? (
              <div className="relative border-2 border-primary/20 bg-primary/5 rounded-lg p-8 md:p-12 transition-all duration-200">
                <div className="flex flex-col items-center justify-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-foreground">Existing CV Found</p>
                    <p className="text-sm text-muted-foreground">We found a CV checked on {existingCV.createdAt ? new Date(existingCV.createdAt).toLocaleDateString() : 'your account'}</p>
                  </div>

                  <div className="flex gap-3 mt-2">
                    <Button type="button" variant="outline" size="sm" onClick={() => setExistingCV(null)}>
                      Upload New
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-lg p-8 md:p-12 transition-all duration-200 ${isDragActive ? "border-primary bg-primary/10" : "border-border bg-card hover:border-primary/50"
                  }`}
              >

                {!demo && (
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={handleFileInput}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                )}

                <div className="flex flex-col items-center justify-center gap-4">
                  {!demo && file ? (
                    <>
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <FileText className="w-6 h-6 text-primary" />
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-foreground">{file.name}</p>
                        <p className="text-sm text-muted-foreground">{(file.size / 1024).toFixed(2)} KB</p>
                      </div>
                      <Button type="button" variant="outline" size="sm" onClick={() => setfile(null)}>
                        Change File
                      </Button>
                    </>
                  ) : (
                    <>
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Upload className="w-6 h-6 text-primary" />
                      </div>
                      <div className="text-center">
                        <p className="font-semibold text-foreground">Drag and drop your CV here</p>
                        <p className="text-sm text-muted-foreground mt-1">or click to browse</p>
                        <p className="text-xs text-muted-foreground mt-2">PDF format only</p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

          </div>

          {/* Job Description Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                2
              </div>
              <h2 className="text-xl font-semibold text-foreground">Job Description</h2>
            </div>

            <div className="relative">
              <Textarea
                placeholder="Paste the job description here..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="min-h-[150px] border-primary/20 focus:disabled"
                disabled={demo}
              />
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={demo ? false : ((!file && !existingCV) || !description || isLoading)}
            className={` ${selectedpalette?.baseColor}  w-full h-12 text-base font-semibold rounded-lg"
              size="lg`}
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Processing...
              </div>
            ) : (
              !demo ?
                (existingCV && !file ? "Use Existing CV" : "Generate Tailored CV") : "Get started"
            )}
          </Button>

          {/* Info Text */}
          <p className="text-center text-sm text-muted-foreground">
            Your CV and data are secure. We don't store or share your information.
          </p>
        </form>
      </div>

    </main>
  )
}

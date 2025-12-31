"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Upload, FileText, LinkIcon } from "lucide-react"
import { palettes } from "@/utils/palettes"
import { useRouter } from "next/navigation"

type props = {
  palette: string;
  demo?: boolean
}

export default function UploadCV({ palette, demo }: props) {
  const [file, setfile] = useState<File | null>(null)
  const [url, setUrl] = useState("")
  const [isDragActive, setIsDragActive] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter();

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
      router.push("/Signin");
      return;
    }

    setIsLoading(true)

    try {
      const formData = new FormData();
      formData.append('file', file!);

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
          url: url,
          filename: filename
        }),
        credentials: 'include' // Enviar cookies
      })

      if (!sendLink.ok) {
        const errorText = await sendLink.text();
        console.error('Edit CV request failed:', errorText);
        setIsLoading(false);
        return;
      }

      setIsLoading(false);
    } catch (error) {
      console.error('Error:', error);
      setIsLoading(false);
    }
  }


  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">

      <div className="p-8 md:p-12">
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
          </div>

          {/* Job Link Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                2
              </div>
              <h2 className="text-xl font-semibold text-foreground">Job Link</h2>
            </div>

            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                <LinkIcon className="w-5 h-5" />
              </div>

              <Input
                type="url"
                placeholder="Paste the job posting link (LinkedIn, Indeed, etc.)"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="pl-10 h-12 border-primary/20 focus:border-primary"
                disabled={demo}
                required={!demo}
              />
            </div>
          </div>

          {/* Submit Button */}
          <Button

            type="submit"
            disabled={demo ? false : (!file || !url || isLoading)}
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
                "Generate Tailored CV" : "Get started"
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

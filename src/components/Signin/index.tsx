"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Google from "@/public/svg/google";
import { SigninButton } from "../SiginButton";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormData } from "@/schemas";
import { PlansModal } from "@/components/PlansModal";

type props = {
  isLogin: boolean;
}

async function checkStatus(authToken: string): Promise<boolean> {
  try {
    const url = `${process.env.NEXT_PUBLIC_BACKEND_URL}/account-status/active?authToken=${authToken}`;
    console.log("🔍 Fetching status from:", url);

    const response = await fetch(url);
    const data = await response.json();
    return data.active ?? false;
  } catch (error) {

    return false;
  }
}

export default function LoginPage({ isLogin }: props) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPlansModal, setShowPlansModal] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);

    try {
      if (!process.env.NEXT_PUBLIC_BACKEND_URL) {
        throw new Error('Backend URL not configured');
      }

      // Determine endpoint based on isLogin
      const endpoint = isLogin ? '/auth/login' : '/auth/signUp';
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
        credentials: 'include',
      });

      const responseData = await response.json();
      console.log('Response:', responseData, 'status:', response.status);

      if (!response.ok) {
        throw new Error(responseData.message || (isLogin ? 'Erro ao fazer login' : 'Erro ao criar conta'));
      }

      router.push('/editcv')

      // For signup, check account status
      if (!isLogin) {
        const isActive = await checkStatus(data.email);
        if (!isActive) {
          setUserEmail(data.email);
          setShowPlansModal(true);
          return;
        }
      }


    } catch (error) {
      console.error("❌ Login error:", error);
      setError(error instanceof Error ? error.message : "An error occurred during login");
      console.error('Login error caught:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight">Welcome back</h2>
          <p className="mt-2 text-sm text-gray-600">
            {isLogin ? "Sign in to your account to continue" : "Sign up to create an account"}
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">{isLogin ? "Sign in" : "Sign up"}</CardTitle>
            <CardDescription>
              {isLogin ? "Enter your credentials below to sign in" : "Enter your credentials below to sign up"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <div className="rounded-md bg-red-50 p-3 text-sm text-red-800 border border-red-200">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit(onSubmit, (errors) => console.error("Validation Errors:", errors))} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  {...register("email")}
                  placeholder="name@example.com"
                  disabled={isLoading}
                />
                {errors.email && (
                  <p className="text-sm text-red-500">{errors.email.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>

                  {isLogin ? (
                    <Link
                      href="/forgot-password"
                      className="text-xs text-gray-500 hover:text-gray-700"
                    >
                      Forgot password?
                    </Link>
                  ) : (
                    <></>
                  )}
                </div>
                <Input
                  id="password"
                  type="password"
                  {...register("password")}
                  disabled={isLoading}
                />
                {errors.password && (
                  <p className="text-sm text-red-500">{errors.password.message}</p>
                )}
              </div>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Signing in...
                  </div>
                ) : (
                  "Sign in"
                )}
              </Button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="px-2 text-gray-500">Or continue with</span>
              </div>
            </div>

            <SigninButton
              provider="google"
              text="Sigin with Google"
              callbackUrl="/dashboard"
              icon={<Google />}
            />
          </CardContent>
          <Separator />
          <CardFooter className="flex justify-center p-6">
            <div className="text-sm text-gray-600">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-medium text-primary hover:text-primary/80"
              >
                Sign up
              </Link>
            </div>
          </CardFooter>
        </Card>
      </div>

      <PlansModal
        isOpen={showPlansModal}
        onClose={() => setShowPlansModal(false)}
      />
    </div>
  );
}

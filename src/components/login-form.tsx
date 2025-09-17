"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { signIn, authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import { Icons } from "@/components/icons";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [step, setStep] = useState<"email" | "otp">("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [githubLoading, setGithubLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // For both sign-in and sign-up, we use "sign-in" type
      // Better Auth will automatically create users if they don't exist
      await authClient.emailOtp.sendVerificationOtp({
        email,
        type: "sign-in",
      });
      setStep("otp");
    } catch (error) {
      console.error("Error sending OTP:", error);
      // Handle error - show toast or error message
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // For both sign-in and sign-up, we use signIn.emailOtp
      // Better Auth automatically creates users if they don't exist
      await authClient.signIn.emailOtp({
        email,
        otp,
      });
      // Redirect will be handled by middleware
    } catch (error) {
      console.error("Error verifying OTP:", error);
      // Handle error - show toast or error message
    } finally {
      setLoading(false);
    }
  };

  const handleSocialSignIn = async (provider: "github" | "google") => {
    const setProviderLoading =
      provider === "github" ? setGithubLoading : setGoogleLoading;

    try {
      await signIn.social(
        {
          provider: provider,
          callbackURL: "/dashboard",
        },
        {
          onRequest: () => {
            setProviderLoading(true);
          },
        },
      );
    } catch (error) {
      console.error(`Error signing in with ${provider}:`, error);
      setProviderLoading(false);
    }
  };

  const resetForm = () => {
    setStep("email");
    setEmail("");
    setOtp("");
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="max-w-md w-full rounded-lg border">
        <CardHeader>
          <CardTitle className="text-lg md:text-xl">
            {step === "email"
              ? "Sign in to continue"
              : "Enter verification code"}
          </CardTitle>
          <CardDescription className="text-xs md:text-sm">
            {step === "email"
              ? "Continue with your email or social providers"
              : `We sent a verification code to ${email}`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {step === "email" ? (
              <>
                <form onSubmit={handleEmailSubmit} className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="m@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      `Continue with Email`
                    )}
                  </Button>
                </form>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">
                      Or continue with
                    </span>
                  </div>
                </div>

                <div className="grid gap-2">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full gap-2 border"
                    disabled={githubLoading}
                    onClick={() => handleSocialSignIn("github")}
                  >
                    {githubLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Icons.Github />
                    )}
                    Continue with GitHub
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full gap-2 border"
                    disabled={googleLoading}
                    onClick={() => handleSocialSignIn("google")}
                  >
                    {googleLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Icons.Google />
                    )}
                    Continue with Google
                  </Button>
                </div>
              </>
            ) : (
              <form onSubmit={handleOtpSubmit} className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="otp">Verification Code</Label>
                  <Input
                    id="otp"
                    type="text"
                    placeholder="Enter 6-digit code"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    maxLength={6}
                    required
                  />
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    "Verify & Continue"
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={resetForm}
                >
                  Back to Email
                </Button>
              </form>
            )}
          </div>
        </CardContent>
      </Card>
      <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
        By clicking continue, you agree to our{" "}
        <a href="/terms-of-service">Terms of Service</a> and{" "}
        <a href="/privacy-policy">Privacy Policy</a>.
      </div>
    </div>
  );
}

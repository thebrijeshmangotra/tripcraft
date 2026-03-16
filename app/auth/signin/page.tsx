"use client";

import { signIn } from "next-auth/react";
import {
  startAuthentication,
  startRegistration,
} from "@simplewebauthn/browser";

import { LoginForm } from "@/components/login-form";
import { GalleryVerticalEnd } from "lucide-react";
import Image from "next/image";
import PlaneImage from "@/public/plane-image.png";

export default function SignIn() {
  const handlePasskeyLogin = async () => {
    try {
      const response = await fetch("/api/webauthn/authenticate", {
        method: "POST",
      });
      const options = await response.json();

      const authResponse = await startAuthentication(options);

      await signIn("webauthn", {
        response: JSON.stringify(authResponse),
        expectedChallenge: options.challenge,
        callbackUrl: "/",
      });
    } catch (error) {
      console.error("Passkey login failed:", error);
    }
  };

  const handlePasskeyRegister = async () => {
    try {
      const email = prompt("Enter your email for passkey registration:");
      if (!email) return;

      const response = await fetch("/api/webauthn/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const options = await response.json();

      await startRegistration(options);
      alert("Passkey registered! You can now sign in with it.");
    } catch (error) {
      console.error("Passkey registration failed:", error);
    }
  };

  return (
    <>
      <div className="w-full grid min-h-svh lg:grid-cols-2">
        <div className="flex flex-col gap-4 p-6 md:p-10">
          <div className="flex justify-center gap-2 md:justify-start">
            <a href="#" className="flex items-center gap-2 font-medium">
              <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
                <GalleryVerticalEnd className="size-4" />
              </div>
              Acme Inc.
            </a>
          </div>
          <div className="flex flex-1 items-center justify-center">
            <div className="w-full max-w-xs">
              <LoginForm />
            </div>
          </div>
        </div>
        <div className="bg-muted relative hidden lg:block">
          <Image
            src={PlaneImage}
            alt="Image"
            className="absolute inset-0 h-full object-contain dark:brightness-[0.2] dark:grayscale"
          />
        </div>
      </div>
      {/*<div className="flex min-h-screen items-center justify-center">
        <Card className="w-96">
          <CardHeader>
            <CardTitle>Sign In</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <button
              onClick={() => signIn("google", { callbackUrl: "/" })}
              className="w-full rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              Continue with Google
            </button>

            <button
              onClick={() => signIn("apple", { callbackUrl: "/" })}
              className="w-full rounded bg-black px-4 py-2 text-white hover:bg-gray-800"
            >
              Continue with Apple
            </button>

            <div className="border-t pt-4">
              <button
                onClick={handlePasskeyLogin}
                className="w-full rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700"
              >
                Sign in with Passkey
              </button>

              <button
                onClick={handlePasskeyRegister}
                className="mt-2 w-full rounded border px-4 py-2 hover:bg-gray-50"
              >
                Register Passkey
              </button>
            </div>
          </CardContent>
        </Card>
      </div>*/}
    </>
  );
}

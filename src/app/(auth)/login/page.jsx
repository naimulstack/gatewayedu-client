"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FaCheck } from "react-icons/fa6";
import { MdArrowRightAlt } from "react-icons/md";

import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";

import { authClient } from "@/lib/auth-client";

export default function SignInPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const { error: signInError } = await authClient.signIn.email({
        email: email.trim(),
        password,
        rememberMe,
        callbackURL: "/",
      });

      if (signInError) {
        setError(signInError.message || "Invalid email or password.");
        return;
      }

      router.push("/");
      router.refresh();
    } catch (err) {
      console.error("Sign in error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F8FAFC] px-4 py-12 dark:bg-[#0B1120]">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl" />

      <div className="relative w-full max-w-md">

        {/* Logo */}
        <div className="mb-4 text-center">
          <Link href="/" className="inline-flex items-center gap-2">
            <Image
              src="/Images/logo.png"
              alt="GateWayEdu Logo"
              width={50}
              height={50}
              priority
              className="h-25 w-auto object-contain"
            />
          </Link>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
            Welcome Back!
          </h1>

          <p className="mt-2 text-sm text-[#64748B] dark:text-[#94A3B8]">
            Sign in to continue your learning journey.
          </p>
        </div>

        {/* Sign In Card */}
        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-xl shadow-slate-200/40 sm:p-9 dark:border-[#334155] dark:bg-[#111827] dark:shadow-black/20">

          <Form onSubmit={handleSubmit} className="flex w-full flex-col gap-5">

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
              >
                {error}
              </div>
            )}

            {/* Email */}
            <TextField
              isRequired
              name="email"
              type="email"
              value={email}
              onChange={setEmail}
              isDisabled={loading}
              className="w-full"
            >
              <Label className="mb-2 block text-sm font-semibold text-[#334155] dark:text-[#CBD5E1]">
                Email Address
              </Label>

              <Input
                placeholder="you@example.com"
                autoComplete="email"
                className="h-12 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-[#0F172A] outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-[#334155] dark:bg-[#0B1120] dark:text-white"
              />

              <FieldError />
            </TextField>

            {/* Password */}
            <TextField
              isRequired
              name="password"
              type="password"
              value={password}
              onChange={setPassword}
              isDisabled={loading}
              className="w-full"
            >
              <div className="mb-2 flex items-center justify-between">
                <Label className="text-sm font-semibold text-[#334155] dark:text-[#CBD5E1]">
                  Password
                </Label>
              </div>

              <Input
                placeholder="Enter your password"
                autoComplete="current-password"
                className="h-12 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-[#0F172A] outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-[#334155] dark:bg-[#0B1120] dark:text-white"
              />

              <FieldError />
            </TextField>

            {/* Remember Me */}
            <label className="flex cursor-pointer items-center gap-2 text-sm text-[#64748B] dark:text-[#94A3B8]">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                disabled={loading}
                className="h-4 w-4 rounded border-[#CBD5E1] accent-indigo-600"
              />
              Remember me
            </label>

            {/* Sign In */}
            <Button
              type="submit"
              isDisabled={loading}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FaCheck />
              {loading ? "Signing In..." : "Sign In"}
              <MdArrowRightAlt />
            </Button>

            {/* Divider */}
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-[#E2E8F0] dark:bg-[#334155]" />
              <span className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                Or continue with
              </span>
              <div className="h-px flex-1 bg-[#E2E8F0] dark:bg-[#334155]" />
            </div>

            {/* Google */}
            <Button
              type="button"
              variant="secondary"
              onPress={() =>
                setError("Google sign-in is not configured yet. Please use email and password.")
              }
              className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-[#E2E8F0] bg-white font-semibold text-[#334155] transition hover:bg-[#F1F5F9] dark:border-[#334155] dark:bg-[#1E293B] dark:text-white dark:hover:bg-[#334155]"
            >
              <svg viewBox="0 0 48 48" className="h-5 w-5">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" transform="translate(0 5)" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.75 7.18l7.73 6C44.42 37.93 46.98 31.84 46.98 24.55z" />
                <path fill="#FBBC05" d="M10.53 28.41a14.4 14.4 0 0 1 0-9.14l-7.98-6.2a24 24 0 0 0 0 21.54l7.98-6.2z" transform="translate(0 5)" />
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.44-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.2C6.51 42.62 14.62 48 24 48z" />
              </svg>

              Continue with Google
            </Button>

          </Form>

          {/* Sign Up link */}
          <p className="mt-7 text-center text-sm text-[#64748B] dark:text-[#94A3B8]">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
            >
              Create Account
            </Link>
          </p>
        </div>

        {/* Footer */}
        <p className="mt-7 text-center text-xs text-[#94A3B8]">
          © 2026 GateWayEdu. All rights reserved.
        </p>

      </div>
    </main>
  );
}

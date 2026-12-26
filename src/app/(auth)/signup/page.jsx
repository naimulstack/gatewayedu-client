"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiArrowRight } from "react-icons/fi";
import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";

import { authClient } from "@/lib/auth-client";

export default function SignUpPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (name.trim().length < 3) {
      return "Name must be at least 3 characters.";
    }

    if (!email.trim()) {
      return "Please enter your email address.";
    }

    if (password.length < 8) {
      return "Password must be at least 8 characters.";
    }

    if (!/[A-Z]/.test(password)) {
      return "Password must contain an uppercase letter.";
    }

    if (!/[0-9]/.test(password)) {
      return "Password must contain at least one number.";
    }

    if (password !== confirmPassword) {
      return "Passwords do not match.";
    }

    if (!agreed) {
      return "Please agree to the Terms of Service and Privacy Policy.";
    }

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      const { error: signUpError } = await authClient.signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
        callbackURL: "/",
      });

      if (signUpError) {
        setError(signUpError.message || "Could not create your account.");
        return;
      }

      router.push("/");
      router.refresh();
    } catch (err) {
      console.error("Sign up error:", err);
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
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-2xl font-bold text-white shadow-lg shadow-indigo-600/20">
              G
            </div>

            <span className="text-2xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
              GateWay<span className="text-indigo-600 dark:text-indigo-400">Edu</span>
            </span>
          </Link>

          <h1 className="mt-8 text-3xl font-extrabold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
            Create Your Account
          </h1>

          <p className="mt-2 text-sm text-[#64748B] dark:text-[#94A3B8]">
            Join GateWayEdu and start your learning journey.
          </p>
        </div>

        {/* Sign Up Card */}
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

            {/* Full Name */}
            <TextField
              isRequired
              name="name"
              value={name}
              onChange={setName}
              isDisabled={loading}
              className="w-full"
              validate={(value) => {
                if (value.trim().length < 3) {
                  return "Name must be at least 3 characters";
                }

                return null;
              }}
            >
              <Label className="mb-2 block text-sm font-semibold text-[#334155] dark:text-[#CBD5E1]">
                Full Name
              </Label>

              <Input
                placeholder="Enter your full name"
                autoComplete="name"
                className="h-12 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-[#0F172A] outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-[#334155] dark:bg-[#0B1120] dark:text-white"
              />

              <FieldError />
            </TextField>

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
              validate={(value) => {
                if (value.length < 8) {
                  return "Password must be at least 8 characters";
                }

                if (!/[A-Z]/.test(value)) {
                  return "Password must contain an uppercase letter";
                }

                if (!/[0-9]/.test(value)) {
                  return "Password must contain at least one number";
                }

                return null;
              }}
            >
              <Label className="mb-2 block text-sm font-semibold text-[#334155] dark:text-[#CBD5E1]">
                Password
              </Label>

              <Input
                placeholder="Create a strong password"
                autoComplete="new-password"
                className="h-12 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-[#0F172A] outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-[#334155] dark:bg-[#0B1120] dark:text-white"
              />

              <Description className="mt-1 text-xs text-[#94A3B8]">
                Minimum 8 characters, 1 uppercase letter and 1 number.
              </Description>

              <FieldError />
            </TextField>

            {/* Confirm Password */}
            <TextField
              isRequired
              name="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={setConfirmPassword}
              isDisabled={loading}
              className="w-full"
            >
              <Label className="mb-2 block text-sm font-semibold text-[#334155] dark:text-[#CBD5E1]">
                Confirm Password
              </Label>

              <Input
                placeholder="Confirm your password"
                autoComplete="new-password"
                className="h-12 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-[#0F172A] outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-[#334155] dark:bg-[#0B1120] dark:text-white"
              />

              <FieldError />
            </TextField>

            {/* Terms */}
            <label className="flex cursor-pointer items-start gap-2 text-sm leading-6 text-[#64748B] dark:text-[#94A3B8]">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                disabled={loading}
                className="mt-1 h-4 w-4 shrink-0 rounded accent-indigo-600"
                required
              />

              <span>
                I agree to the{" "}
                <Link
                  href="/terms"
                  className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  Terms of Service
                </Link>
                {" "}and{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

            {/* Create Account */}
            <Button
              type="submit"
              isDisabled={loading}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Create Account"}
              <FiArrowRight />
            </Button>

            {/* Divider */}
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-[#E2E8F0] dark:bg-[#334155]" />
              <span className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
                Or sign up with
              </span>
              <div className="h-px flex-1 bg-[#E2E8F0] dark:bg-[#334155]" />
            </div>

            {/* Google */}
            <Button
              type="button"
              variant="secondary"
              onPress={() =>
                setError("Google sign-up is not configured yet. Please use email and password.")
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

          {/* Sign In Link */}
          <p className="mt-7 text-center text-sm text-[#64748B] dark:text-[#94A3B8]">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
            >
              Sign In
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

"use client";

import Link from "next/link";
import { useActionState } from "react";
import { LogIn, Orbit, UserPlus } from "lucide-react";
import {
  loginAction,
  registerAction,
  type AuthFormState,
} from "@/app/actions/space-actions";

const initialState: AuthFormState = {};

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState
  );

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-cyan-500/25 bg-[#0c182e] p-8">
      <div className="mb-6 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-400">
          <Orbit className="h-6 w-6" />
        </span>
        <h1 className="mt-3 text-2xl font-bold text-white">
          Sign in to SpaceTrack
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Access Mission Control with your SQLite operator account.
        </p>
      </div>

      <form action={formAction} className="space-y-4">
        <div>
          <label
            htmlFor="login-email"
            className="mb-1 block text-xs font-medium text-slate-300"
          >
            Email
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            required
            placeholder="commander@spacetrack.dev"
            className="w-full rounded-lg border border-slate-700 bg-[#081224] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="mb-1 block text-xs font-medium text-slate-300"
          >
            Password
          </label>
          <input
            id="login-password"
            name="password"
            type="password"
            required
            placeholder="••••••••"
            className="w-full rounded-lg border border-slate-700 bg-[#081224] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        {state.error && (
          <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
            {state.error}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-400 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300 disabled:opacity-50"
        >
          <LogIn className="h-4 w-4" />
          {isPending ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <div className="mt-5 rounded-lg border border-slate-800 bg-[#081224] p-3 text-xs text-slate-400">
        Demo operator:{" "}
        <code className="text-cyan-300">commander@spacetrack.dev</code> /{" "}
        <code className="text-cyan-300">space123</code>
      </div>

      <p className="mt-4 text-center text-xs text-slate-400">
        New operator?{" "}
        <Link href="/register" className="font-medium text-cyan-400 hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}

export function RegisterForm() {
  const [state, formAction, isPending] = useActionState(
    registerAction,
    initialState
  );

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-cyan-500/25 bg-[#0c182e] p-8">
      <div className="mb-6 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-400">
          <UserPlus className="h-6 w-6" />
        </span>
        <h1 className="mt-3 text-2xl font-bold text-white">
          Register Operator
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Create a new SpaceTrack account stored securely in SQLite.
        </p>
      </div>

      <form action={formAction} className="space-y-4">
        <div>
          <label
            htmlFor="register-name"
            className="mb-1 block text-xs font-medium text-slate-300"
          >
            Full Name
          </label>
          <input
            id="register-name"
            name="name"
            type="text"
            required
            placeholder="Alex Morgan"
            className="w-full rounded-lg border border-slate-700 bg-[#081224] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="register-email"
            className="mb-1 block text-xs font-medium text-slate-300"
          >
            Email
          </label>
          <input
            id="register-email"
            name="email"
            type="email"
            required
            placeholder="operator@spacetrack.dev"
            className="w-full rounded-lg border border-slate-700 bg-[#081224] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="register-password"
            className="mb-1 block text-xs font-medium text-slate-300"
          >
            Password
          </label>
          <input
            id="register-password"
            name="password"
            type="password"
            required
            minLength={6}
            placeholder="Minimum 6 characters"
            className="w-full rounded-lg border border-slate-700 bg-[#081224] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        {state.error && (
          <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
            {state.error}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-400 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300 disabled:opacity-50"
        >
          <UserPlus className="h-4 w-4" />
          {isPending ? "Creating account..." : "Create Account"}
        </button>
      </form>

      <p className="mt-5 text-center text-xs text-slate-400">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-cyan-400 hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}

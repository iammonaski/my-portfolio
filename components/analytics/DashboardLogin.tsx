"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { Loader2, Lock } from "lucide-react";

export default function DashboardLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/analytics/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!response.ok) {
        setError("Incorrect password.");
        return;
      }
      window.location.reload();
    } catch {
      setError("Login failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-4">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm border border-rule bg-[#101010] p-8"
      >
        <div className="flex size-10 items-center justify-center border border-rule text-signal">
          <Lock size={16} />
        </div>
        <h1 className="mt-5 font-display text-2xl font-medium tracking-[-0.025em] text-ink">
          Portfolio analytics
        </h1>
        <p className="mt-2 text-sm leading-6 text-copy">
          Enter the dashboard password to continue.
        </p>

        <label htmlFor="dashboard-password" className="sr-only">
          Password
        </label>
        <input
          id="dashboard-password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
          className="mt-6 h-11 w-full border border-rule bg-transparent px-3 font-mono text-sm text-ink outline-none focus-visible:border-signal"
          placeholder="Password"
          required
        />

        {error && <p className="mt-3 text-xs text-[#eb6263]">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-5 flex h-11 w-full items-center justify-center gap-2 bg-ink font-mono text-[11px] tracking-[0.04em] text-canvas uppercase transition-colors hover:bg-signal disabled:opacity-50"
        >
          {loading && <Loader2 size={13} className="animate-spin" />}
          Enter
        </button>
      </form>
    </main>
  );
}

"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

const sessionChannel = "make-my-marriage-session";

const inputClass =
  "mt-1 w-full rounded-lg border border-outline bg-white p-2.5";
const buttonClass =
  "min-h-11 rounded-lg bg-petrol px-4 py-2 font-semibold text-white disabled:opacity-60";

export function Field({
  label,
  name,
  type = "text",
  minLength,
  maxLength,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  minLength?: number;
  maxLength?: number;
  autoComplete?: string;
}) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <input
        className={inputClass}
        name={name}
        type={type}
        minLength={minLength}
        maxLength={maxLength}
        autoComplete={autoComplete}
        required
      />
    </label>
  );
}

export function FlowForm({
  flow,
}: {
  flow: "signup" | "login" | "wedding" | "logout";
}) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const wedding = flow === "wedding";
  const logout = flow === "logout";
  const signup = flow === "signup";
  const account = signup || flow === "login";
  const sessionUpdates = useRef<BroadcastChannel | null>(null);
  useEffect(() => {
    if (!logout || typeof BroadcastChannel === "undefined") return;
    const channel = new BroadcastChannel(sessionChannel);
    sessionUpdates.current = channel;
    channel.onmessage = ({ data }) => {
      if (data === "logout") window.location.replace("/login");
    };
    return () => {
      sessionUpdates.current = null;
      channel.close();
    };
  }, [logout]);
  const buttonLabel = {
    signup: "Create account",
    login: "Log in",
    wedding: "Create wedding",
    logout: "Log out",
  }[flow];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage("");
    const { city, ...fields } = Object.fromEntries(
      new FormData(event.currentTarget),
    );
    try {
      const response = await fetch(
        wedding ? "/api/wedding" : `/api/auth/${flow}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            wedding
              ? { ...fields, timeZone: "Asia/Kolkata", location: { city } }
              : fields,
          ),
        },
      );
      const result = await response.json();
      if (!response.ok) {
        setMessage(result.error?.message ?? "Please try again.");
        return;
      }
      if (logout) sessionUpdates.current?.postMessage("logout");
      window.location.assign(
        logout
          ? "/"
          : wedding || result.data.hasWedding
            ? "/app"
            : "/onboarding",
      );
    } catch {
      setMessage("Could not complete the request. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      className="mt-6 space-y-4"
      onInput={() => setMessage("")}
      onSubmit={submit}
      aria-busy={busy}
    >
      {signup && (
        <Field label="Name" name="name" maxLength={100} autoComplete="name" />
      )}
      {!wedding && !logout && (
        <>
          <Field
            label="Email"
            name="email"
            type="email"
            maxLength={254}
            autoComplete="email"
          />
          <Field
            label={signup ? "Password (at least 12 characters)" : "Password"}
            name="password"
            type="password"
            minLength={signup ? 12 : undefined}
            maxLength={128}
            autoComplete={signup ? "new-password" : "current-password"}
          />
        </>
      )}
      {wedding && (
        <>
          <Field label="Bride’s name" name="brideName" maxLength={150} />
          <Field label="Groom’s name" name="groomName" maxLength={150} />
          <Field label="Wedding date" name="weddingDate" type="date" />
          <Field label="Wedding city" name="city" maxLength={150} />
        </>
      )}
      {message && (
        <p className="text-sm text-danger" role="alert">
          {message}
        </p>
      )}
      <button
        type="submit"
        className={account ? `${buttonClass} w-full` : buttonClass}
        disabled={busy}
      >
        {busy ? "Please wait…" : buttonLabel}
      </button>
    </form>
  );
}

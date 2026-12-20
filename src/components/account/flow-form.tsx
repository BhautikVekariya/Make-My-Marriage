"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { weddingRequired } from "@/modules/weddings/validation-messages";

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
  defaultValue,
  markRequired = false,
  requiredMessage,
}: {
  label: string;
  name: string;
  type?: string;
  minLength?: number;
  maxLength?: number;
  autoComplete?: string;
  defaultValue?: string;
  markRequired?: boolean;
  requiredMessage?: string;
}) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      {markRequired && (
        <span aria-hidden="true" className="text-danger">
          {" "}
          *
        </span>
      )}
      <input
        className={inputClass}
        name={name}
        type={type}
        minLength={minLength}
        maxLength={maxLength}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        required
        onInvalid={({ currentTarget }) => {
          if (requiredMessage && !currentTarget.value.trim()) {
            currentTarget.setCustomValidity(requiredMessage);
          }
        }}
        onInput={({ currentTarget }) => currentTarget.setCustomValidity("")}
        pattern={
          markRequired && type === "text" ? String.raw`.*\S.*` : undefined
        }
      />
    </label>
  );
}

export type WeddingSettings = {
  brideName: string;
  groomName: string;
  weddingDate: string;
  city: string;
  timeZone: string;
  title: string;
  description: string;
};

export function FlowForm({
  flow,
  homepage = false,
  timeZones,
  settings,
}: {
  homepage?: boolean;
  settings?: WeddingSettings;
  timeZones?: string[];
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
      if (data === "logout") window.location.replace(homepage ? "/" : "/login");
    };
    return () => {
      sessionUpdates.current = null;
      channel.close();
    };
  }, [logout, homepage]);
  const buttonLabel = {
    signup: "Create account",
    login: "Log in",
    wedding: settings ? "Save and continue" : "Create wedding",
    logout: homepage ? "Sign out" : "Log out",
  }[flow];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage("");
    const { city, ...fields } = Object.fromEntries(
      new FormData(event.currentTarget),
    );
    const cityChanged = wedding && (!settings || city !== settings.city);
    if (settings) {
      for (const key of [
        "brideName",
        "groomName",
        "weddingDate",
        "timeZone",
        "title",
        "description",
      ] as const) {
        if (fields[key] === settings[key]) delete fields[key];
      }
      if (!cityChanged && !Object.keys(fields).length) {
        window.location.assign("/app");
        return;
      }
    } else if (wedding) {
      for (const key of ["title", "description"]) {
        if (!String(fields[key] ?? "").trim()) delete fields[key];
      }
    }
    try {
      const response = await fetch(
        wedding ? "/api/wedding" : `/api/auth/${flow}`,
        {
          method: settings ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            cityChanged ? { ...fields, location: { city } } : fields,
          ),
        },
      );
      const result = await response.json();
      if (!response.ok && !(logout && response.status === 401)) {
        setMessage(result.error?.message ?? "Please try again.");
        return;
      }
      if (logout) sessionUpdates.current?.postMessage("logout");
      window.location.assign(logout ? "/" : wedding ? "/app" : "/onboarding");
    } catch {
      setMessage("Could not complete the request. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      className={
        wedding
          ? "mt-8 grid grid-cols-1 gap-5 [&_input]:mt-2 [&_input]:min-h-12 [&_input]:min-w-0 [&_input]:rounded-xl [&_input]:border-petrol/35 [&_input]:px-4 [&_input]:text-base [&_input]:font-normal [&_input:focus]:border-petrol [&_button]:mt-2 [&_button]:min-h-12 [&_button]:rounded-xl [&_button:hover]:bg-primary-hover"
          : "mt-6 space-y-4"
      }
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
          {!signup && (
            <Link
              href="/forgot-password"
              className="self-end text-sm font-semibold text-petrol underline"
            >
              Forgot password?
            </Link>
          )}
        </>
      )}
      {wedding && (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="Bride’s name"
              name="brideName"
              requiredMessage={weddingRequired.brideName}
              markRequired
              defaultValue={settings?.brideName}
              maxLength={150}
            />
            <Field
              label="Groom’s name"
              name="groomName"
              requiredMessage={weddingRequired.groomName}
              markRequired
              defaultValue={settings?.groomName}
              maxLength={150}
            />
            <Field
              label="Wedding date"
              name="weddingDate"
              markRequired
              defaultValue={settings?.weddingDate}
              type="date"
            />
            <Field
              label="Wedding city"
              name="city"
              requiredMessage={weddingRequired.city}
              markRequired
              defaultValue={settings?.city}
              maxLength={150}
            />
          </div>
          <label className="block min-w-0 text-sm font-semibold">
            Time zone{" "}
            <span aria-hidden="true" className="text-danger">
              *
            </span>
            <select
              name="timeZone"
              required
              defaultValue={settings?.timeZone ?? "Asia/Kolkata"}
              className="mt-2 block min-h-12 w-full rounded-xl border border-petrol/35 bg-white px-4 text-base font-normal"
            >
              <option value="Asia/Kolkata">India (Asia/Kolkata)</option>
              <option value="UTC">UTC</option>
              {timeZones?.map((zone) => (
                <option key={zone} value={zone}>
                  {zone.replaceAll("_", " ")}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-semibold">
            Wedding title (optional)
            <input
              name="title"
              defaultValue={settings?.title}
              maxLength={150}
              className={inputClass}
              placeholder="Aarav & Diya’s wedding"
            />
          </label>
          <label className="block text-sm font-semibold">
            Description (optional)
            <textarea
              name="description"
              defaultValue={settings?.description}
              rows={3}
              maxLength={2000}
              className="mt-2 block w-full resize-y rounded-xl border border-petrol/35 px-4 py-3 text-base font-normal"
            />
          </label>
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

"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { FlowForm } from "@/components/account/flow-form";

export type HomeAccount = {
  name: string;
  email: string;
  member: boolean;
} | null;

export function HomeActions({ account }: { account: HomeAccount }) {
  const router = useRouter();
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    function closeOutside(event: Event) {
      const panel = menu.current;
      if (
        panel &&
        event.target instanceof Node &&
        !panel.contains(event.target)
      )
        panel.open = false;
    }
    async function checkSession() {
      if (document.hidden) return;
      try {
        const response = await fetch("/api/auth/me", {
          cache: "no-store",
          signal,
        });
        if (response.status === 401) {
          if (account) router.refresh();
        } else if (response.ok) {
          const { data } = await response.json();
          if (
            data.user.email !== account?.email ||
            data.user.name !== account?.name ||
            Boolean(data.membership) !== account?.member
          )
            router.refresh();
        }
      } catch {
        // Keep the last verified view during temporary connection failures.
      }
    }
    window.addEventListener("focus", checkSession, { signal });
    window.addEventListener(
      "pageshow",
      (event) => {
        if (event.persisted) void checkSession();
      },
      { signal },
    );
    document.addEventListener("pointerdown", closeOutside, { signal });
    document.addEventListener("focusin", closeOutside, { signal });
    const timer = account ? window.setInterval(checkSession, 60000) : undefined;
    return () => {
      controller.abort();
      window.clearInterval(timer);
    };
  }, [account, router]);

  const destination = account?.member ? "/app" : "/onboarding";
  const label = account?.member ? "Dashboard" : "Complete setup";
  const words = account?.name.trim().split(/\s+/) ?? [];
  const initials = [words[0], words.length > 1 ? words.at(-1) : undefined]
    .map((word) => Array.from(word ?? "")[0])
    .join("")
    .toUpperCase();
  return (
    <div className="flex shrink-0 items-center gap-2 sm:gap-3">
      {!account && (
        <Link
          href="/login"
          className="inline-flex min-h-11 items-center rounded-full px-2 text-label-md font-semibold text-primary hover:bg-secondary-container/50 sm:px-4"
        >
          Sign in
        </Link>
      )}
      <Link
        href={account ? destination : "/signup"}
        className="inline-flex min-h-11 items-center rounded-full bg-primary px-3 text-label-md font-semibold text-on-primary hover:bg-primary-hover sm:px-5"
      >
        {account ? label : "Start planning"}
      </Link>
      {account && (
        <details
          key={account.email}
          ref={menu}
          className="group relative"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.currentTarget.open = false;
              event.currentTarget.querySelector("summary")?.focus();
            }
          }}
        >
          <summary
            aria-label="Account options"
            className="flex min-h-11 cursor-pointer list-none items-center gap-1 rounded-full text-petrol focus-visible:ring-2 [&::-webkit-details-marker]:hidden"
          >
            <span className="grid size-10 place-items-center rounded-full bg-sage font-heading text-sm font-bold">
              {initials}
            </span>
            <ChevronDown
              aria-hidden
              size={16}
              className="group-open:rotate-180"
            />
          </summary>
          <div className="absolute right-0 top-full mt-2 w-64 max-w-[90vw] rounded-2xl border border-border bg-white p-2 text-sm text-petrol shadow-lg">
            <div className="mb-1 border-b border-border px-3 py-3 wrap-anywhere">
              <strong>{account.name}</strong>
              <p className="text-on-surface-variant">{account.email}</p>
            </div>
            <Link
              className="block rounded-lg px-3 py-3 hover:bg-sage/40"
              href={destination}
            >
              {label}
            </Link>
            {account.member && (
              <Link
                className="block rounded-lg px-3 py-3 hover:bg-sage/40"
                href="/onboarding"
              >
                Wedding Settings
              </Link>
            )}
            <div className="border-t border-border [&_form]:mt-1 [&_button]:w-full [&_button]:bg-transparent [&_button]:px-3 [&_button]:text-left [&_button]:text-petrol [&_button:hover]:bg-sage/40">
              <FlowForm flow="logout" homepage />
            </div>
          </div>
        </details>
      )}
    </div>
  );
}

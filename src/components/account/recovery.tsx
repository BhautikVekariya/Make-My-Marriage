"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  MailCheck,
  Check,
  Clock,
  Info,
  Heart,
} from "lucide-react";
import { BrandMark } from "@/components/home/icon";

const copy = {
  forgot: [
    "Account recovery",
    "Forgot your",
    "password?",
    "Enter your email address and we’ll send you a link to reset your password.",
  ],
  sent: [
    "Reset link sent",
    "Check your",
    "email",
    "If an account exists for this email address, we’ll send you a password reset link.",
  ],
  reset: [
    "Account recovery",
    "Create a",
    "new password",
    "Choose a new password for your Make My Marriage account.",
  ],
  done: [
    "All set",
    "Password",
    "updated!",
    "Your password has been reset successfully. You can now sign in with your new password.",
  ],
  invalid: [
    "Link expired",
    "This link is",
    "no longer valid",
    "Your password reset link has expired or has already been used. Request a new link to continue.",
  ],
};
const primary =
  "flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-petrol px-4 font-semibold text-white hover:bg-primary-hover disabled:bg-white disabled:text-on-surface-variant disabled:border disabled:border-border";
const input =
  "h-12 w-full rounded-lg border border-border bg-white px-3 text-base";
function PasswordField({ confirm = false }: { confirm?: boolean }) {
  const [show, toggle] = useState(false);
  const id = confirm ? "confirm" : "password";
  const label = confirm ? "Confirm new password" : "New password";
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      <div className="relative mt-2">
        <input
          required
          autoComplete="new-password"
          type={show ? "text" : "password"}
          className={input + " pr-20"}
          id={id}
          name={id}
          placeholder={confirm ? "Re-enter new password" : "Enter new password"}
          aria-describedby="rules"
          maxLength={128}
        />
        <button
          type="button"
          className="absolute inset-y-0 right-0 px-3 font-semibold text-petrol"
          aria-label={(show ? "Hide " : "Show ") + label.toLowerCase()}
          onClick={() => toggle(!show)}
        >
          {show ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}
export function Recovery({ initial }: { initial: "forgot" | "reset" }) {
  const [state, setState] = useState<keyof typeof copy>(initial);
  const [email, setEmail] = useState("");
  const [seconds, count] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const token = useRef("");
  const [label, title, accent, description] = copy[state];
  const Icon =
    state === "sent"
      ? MailCheck
      : state === "done"
        ? Check
        : state === "invalid"
          ? Clock
          : null;
  useEffect(() => {
    if (initial !== "reset") return;
    function readLink() {
      token.current = location.hash.slice(1);
      setError("");
      setState(/^[\w-]{43}$/.test(token.current) ? "reset" : "invalid");
    }
    readLink();
    window.addEventListener("hashchange", readLink);
    return () => window.removeEventListener("hashchange", readLink);
  }, [initial]);
  useEffect(() => {
    if (state !== initial) heading.current?.focus();
  }, [state, initial]);
  useEffect(() => {
    if (seconds) {
      const timer = setTimeout(() => count(seconds - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [seconds]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || seconds) return;
    const form = new FormData(event.currentTarget);
    const reset = state === "reset";
    const password = String(form.get("password"));
    if (reset && password.length < 12)
      return setError("Use at least 12 characters.");
    if (reset && password !== form.get("confirm"))
      return setError("Passwords do not match.");
    setBusy(true);
    setError("");
    try {
      const response = await fetch(
        reset ? "/api/auth/reset-password" : "/api/auth/forgot-password",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            reset ? { token: token.current, password } : { email },
          ),
        },
      );
      const body = await response.json();
      if (
        reset &&
        (body.error?.code === "TOKEN_EXPIRED" ||
          body.error?.code === "INVALID_TOKEN")
      ) {
        setState("invalid");
        return;
      }
      if (!response.ok || !body.success) {
        setError(body.error?.message || "Please try again.");
        return;
      }
      if (reset) {
        history.replaceState(history.state, "", location.pathname);
        token.current = "";
        setState("done");
      } else {
        count(45);
        setState("sent");
      }
    } catch {
      setError("Couldn’t connect. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="grid min-h-svh grid-cols-1 bg-ivory text-sm lg:grid-cols-2">
      <div className="flex flex-col p-6 lg:p-8">
        <header className="flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3 font-heading font-bold"
          >
            <BrandMark size={28} />
            <span>
              Make My Marriage
              <span className="hidden text-xs font-medium text-on-surface-variant lg:block">
                Wedding Workspace
              </span>
            </span>
          </Link>
          {state !== "done" && (
            <Link href="/login" className="text-petrol lg:hidden">
              Sign in
            </Link>
          )}
        </header>
        <section className="mx-auto w-full max-w-[380px] space-y-6 py-8 lg:my-auto">
          {Icon && (
            <div
              className={
                "grid size-14 place-items-center text-petrol " +
                (state === "done"
                  ? "rounded-full bg-sage"
                  : state === "sent"
                    ? "rounded-panel bg-sage"
                    : "rounded-panel bg-surface-container-low")
              }
            >
              <Icon size={28} />
            </div>
          )}
          <div>
            <p className="text-label-sm tracking-widest text-petrol uppercase">
              {label}
            </p>
            <h1
              ref={heading}
              tabIndex={-1}
              className="my-1 font-heading text-headline-lg-mobile lg:text-headline-lg"
            >
              {title}{" "}
              {state !== "sent" && state !== "done" && (
                <br className="hidden lg:block" />
              )}
              <em className="font-editorial font-normal text-petrol">
                {accent}
              </em>
            </h1>
            <p className="mt-3 leading-relaxed text-on-surface-variant">
              {description}
            </p>
          </div>
          {state === "done" ? (
            <>
              <p className="flex gap-3 rounded-lg border border-border bg-white p-4">
                <Heart className="shrink-0 text-petrol" />
                Your wedding workspace is ready whenever you are.
              </p>
              <Link className={primary} href="/login">
                Sign in <ArrowRight size={18} />
              </Link>
            </>
          ) : state === "invalid" ? (
            <Link className={primary} href="/forgot-password">
              Request a new link <ArrowRight size={18} />
            </Link>
          ) : (
            <form
              method="post"
              className="space-y-4"
              onSubmit={submit}
              onInput={() => setError("")}
              aria-busy={busy}
            >
              {state === "forgot" ? (
                <div>
                  <label className="font-semibold" htmlFor="email">
                    Email address
                  </label>
                  <div className="relative mt-2">
                    <Mail
                      className="absolute top-4 left-4 text-on-surface-variant"
                      size={17}
                    />
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={254}
                      disabled={busy}
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={input + " pl-11"}
                    />
                  </div>
                </div>
              ) : state === "sent" ? (
                <>
                  <p className="flex items-center gap-3 rounded-lg border border-border bg-white p-4 wrap-anywhere">
                    <Mail className="shrink-0" size={18} />
                    {email}
                  </p>
                  <p className="flex gap-3 rounded-lg bg-surface-container-low p-4">
                    <Info size={18} className="shrink-0" />
                    Didn’t see it in your inbox? Check your spam or promotions
                    folder, or request a new link below.
                  </p>
                </>
              ) : (
                <>
                  <PasswordField />
                  <p
                    className="rounded-lg border border-border bg-white p-3"
                    id="rules"
                  >
                    Use 12–128 characters.
                  </p>
                  <PasswordField confirm />
                </>
              )}
              {error && (
                <p role="alert" className="text-danger">
                  {error}
                </p>
              )}
              <button className={primary} disabled={busy || seconds > 0}>
                {busy
                  ? "Please wait…"
                  : state === "reset"
                    ? "Reset password"
                    : state === "forgot"
                      ? "Send reset link"
                      : seconds
                        ? `Resend email in ${seconds}s`
                        : "Resend email"}
                {!seconds && <ArrowRight size={18} />}
              </button>
            </form>
          )}
          {state !== "done" && (
            <div
              className={
                "flex items-center text-petrol " +
                (state === "sent" ? "justify-between" : "justify-center")
              }
            >
              {state === "sent" && (
                <button
                  disabled={busy}
                  className="font-semibold underline"
                  onClick={() => {
                    count(0);
                    setError("");
                    setState("forgot");
                  }}
                >
                  Try another email
                </button>
              )}
              <Link href="/login" className="flex min-h-11 items-center gap-2">
                <ArrowLeft size={16} />
                Back to sign in
              </Link>
            </div>
          )}
        </section>
        <Link
          href="/"
          className="hidden items-center gap-2 text-petrol lg:flex"
        >
          <ArrowLeft size={16} />
          Back to the homepage
        </Link>
      </div>
      <aside
        className={
          "relative mx-6 mt-auto mb-8 h-50 overflow-hidden rounded-3xl text-white lg:m-0 lg:block lg:h-auto lg:rounded-none " +
          (state === "reset" ? "hidden" : "")
        }
      >
        <Image
          fill
          src="/wedding-photos/recovery.webp"
          sizes="(min-width:1024px) 50vw,100vw"
          alt=""
          className="object-cover"
        />
        <div className="absolute inset-0 flex flex-col justify-end gap-2 bg-linear-to-t from-[#052524] via-[#052524]/60 to-transparent p-6 lg:p-12">
          <div className="lg:hidden">
            <p className="text-label-sm uppercase">Make My Marriage</p>
            <p className="font-heading text-xl font-bold">
              Plan together. Celebrate better.
            </p>
          </div>
          <div className="hidden space-y-3 lg:block">
            <p className="text-label-sm uppercase">
              Made for your happily ever after
            </p>
            <p className="font-heading text-4xl font-bold">
              A little less planning.
              <br />A lot more celebrating.
            </p>
            <p className="max-w-sm">
              One calm place for the people, moments, and details that make your
              wedding yours.
            </p>
          </div>
        </div>
      </aside>
    </main>
  );
}

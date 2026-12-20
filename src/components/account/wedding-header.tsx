import Link from "next/link";
import { FlowForm } from "./flow-form";
export type WeddingMember = { name: string; role: "ADMIN" | "MANAGER" };
export function WeddingHeader({ member }: { member?: WeddingMember }) {
  return (
    <header className="border-b border-border bg-white px-4 sm:px-8">
      <div className="mx-auto flex min-h-18 max-w-5xl items-center justify-between gap-2">
        <Link
          href="/"
          className="flex items-center gap-2 font-heading text-sm font-extrabold text-petrol sm:text-base"
        >
          <svg
            aria-hidden="true"
            width="42"
            height="36"
            viewBox="0 0 42 36"
            fill="none"
            strokeWidth="2.4"
          >
            <circle cx="15" cy="19" r="12" stroke="currentColor" />
            <circle cx="27" cy="19" r="12" className="stroke-champagne" />
            <path d="M23 10a12 12 0 0 1 4 9" stroke="currentColor" />
          </svg>
          Make My Marriage
        </Link>
        <div className="flex items-center gap-3 sm:gap-5">
          {member && (
            <div className="hidden items-center gap-3 border-r border-border pr-5 sm:flex">
              <span className="max-w-48 truncate text-sm font-medium">
                {member.name}
              </span>
              <span className="rounded-md bg-sage/50 px-2 py-1 font-heading text-xs font-bold text-petrol">
                {member.role === "ADMIN" ? "Admin" : "Manager"}
              </span>
            </div>
          )}
          <div className="text-right [&_form]:mt-0 [&_button]:bg-transparent [&_button]:px-2 [&_button]:text-sm [&_button]:text-petrol [&_button:hover]:underline">
            <FlowForm flow="logout" />
          </div>
        </div>
      </div>
    </header>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import { BrandMark } from "@/components/home/icon";

export function FlowPage({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <>
      <header className="px-6 py-4 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-3 rounded-lg font-heading font-bold text-petrol"
        >
          <BrandMark size={36} />
          Make My Marriage
        </Link>
      </header>
      <main className="mx-auto max-w-lg px-6 pb-12 pt-6 sm:pb-20 sm:pt-12">
        <section className="rounded-panel border border-border bg-surface p-6 shadow-panel sm:p-8">
          <h1 className="font-heading text-3xl font-bold">{heading}</h1>
          {children}
        </section>
      </main>
    </>
  );
}

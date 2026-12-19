import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { BrandMark } from "@/components/home/icon";

export function AccountPage({
  heading,
  description,
  children,
}: {
  heading: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="grid min-h-svh lg:grid-cols-2">
      <div className="flex min-h-svh flex-col bg-ivory">
        <header className="flex flex-wrap items-center gap-x-6 gap-y-2 px-6 py-5 sm:px-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg font-heading font-bold text-petrol"
          >
            <BrandMark size={32} />
            Make My Marriage
          </Link>
        </header>
        <section className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 pb-16 pt-8 sm:px-8">
          <h1 className="max-w-sm font-editorial text-4xl leading-tight text-petrol sm:text-5xl">
            {heading}
          </h1>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-on-surface-variant">
            {description}
          </p>
          {children}
        </section>
        <div className="px-6 pb-5 sm:px-10">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-semibold text-petrol hover:underline"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to homepage
          </Link>
        </div>
      </div>
      <div className="relative hidden bg-sage lg:block">
        <Image
          src="/wedding-photos/sign-in-wedding.webp"
          alt="An Indian bride and groom smiling beneath a floral mandap"
          fill
          sizes="(min-width: 1024px) 50vw, 1px"
          className="object-cover object-[center_38%]"
        />
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 to-transparent px-10 pb-12 pt-32 text-white xl:px-14">
          <p className="max-w-md font-editorial text-4xl leading-tight xl:text-5xl">
            Make room for the moments that matter.
          </p>
        </div>
      </div>
    </main>
  );
}

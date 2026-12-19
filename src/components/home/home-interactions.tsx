import { primaryLinks } from "@/components/home/home-data";

export function PrimaryNavigation() {
  return (
    <nav aria-label="Primary" className="hidden lg:flex items-center gap-10">
      {primaryLinks.map(({ href, label }) => (
        <a
          key={href}
          href={href}
          className="font-label text-label-md text-on-surface-variant hover:text-on-surface transition-colors duration-150 whitespace-nowrap"
        >
          {label}
        </a>
      ))}
    </nav>
  );
}

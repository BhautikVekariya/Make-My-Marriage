export function BrandMark({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill="#164E4A"></rect>
      <path
        d="M8 25V13.5C8 11.8 10.1 11 11.3 12.2L15.5 16.5L19.7 12.2C20.9 11 23 11.8 23 13.5V25"
        stroke="#FAF8F3"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      ></path>
      <path
        d="M13 25V13.5C13 11.8 15.1 11 16.3 12.2L20.5 16.5L24.7 12.2C25.9 11 28 11.8 28 13.5V25"
        stroke="#C5A477"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      ></path>
      <circle cx="18" cy="19" r="1.75" fill="#FAF8F3"></circle>
    </svg>
  );
}

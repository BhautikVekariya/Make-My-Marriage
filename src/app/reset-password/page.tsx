import { Recovery } from "@/components/account/recovery";
export const metadata = { title: "Reset password", robots: { index: false } };
export default function Page() {
  return <Recovery initial="reset" />;
}

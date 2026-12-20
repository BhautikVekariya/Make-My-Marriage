import { Recovery } from "@/components/account/recovery";
export const metadata = { title: "Forgot password", robots: { index: false } };
export default function Page() {
  return <Recovery initial="forgot" />;
}

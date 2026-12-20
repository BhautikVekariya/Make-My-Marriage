import Link from "next/link";
import { redirect } from "next/navigation";
import { FlowForm } from "@/components/account/flow-form";
import { AccountPage } from "@/components/account/account-page";
import { getUser } from "@/server/auth/sessions";

export default async function LoginPage() {
  const user = await getUser();
  if (user) redirect("/onboarding");

  return (
    <AccountPage
      heading="Welcome back."
      description="Sign in to your wedding workspace."
    >
      <FlowForm flow="login" />
      <p className="mt-6 text-center text-sm">
        New to Make My Marriage?{" "}
        <Link className="font-semibold text-petrol underline" href="/signup">
          Create an account
        </Link>
      </p>
    </AccountPage>
  );
}

import Link from "next/link";
import { redirect } from "next/navigation";
import { FlowForm } from "@/components/account/flow-form";
import { AccountPage } from "@/components/account/account-page";
import { getUser } from "@/server/auth/sessions";
import { getWeddingContext } from "@/modules/weddings/weddings";

export default async function SignupPage() {
  const user = await getUser();
  if (user)
    redirect((await getWeddingContext(user._id)) ? "/app" : "/onboarding");

  return (
    <AccountPage
      heading="Your forever starts here."
      description="Create an account to start planning your wedding together."
    >
      <FlowForm flow="signup" />
      <p className="mt-6 text-center text-sm">
        Already have an account?{" "}
        <Link className="font-semibold text-petrol underline" href="/login">
          Sign in
        </Link>
      </p>
    </AccountPage>
  );
}

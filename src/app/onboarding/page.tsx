import { redirect } from "next/navigation";
import { FlowForm } from "@/components/account/flow-form";
import { FlowPage } from "@/components/account/flow-page";
import { getUser } from "@/server/auth/sessions";
import { getWeddingContext } from "@/modules/weddings/weddings";

export default async function OnboardingPage() {
  const user = await getUser();
  if (!user) redirect("/login");
  if (await getWeddingContext(user._id)) redirect("/app");

  return (
    <FlowPage heading="Set up your wedding">
      <FlowForm flow="wedding" />
      <FlowForm flow="logout" />
    </FlowPage>
  );
}

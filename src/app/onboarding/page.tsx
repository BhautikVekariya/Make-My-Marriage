import { WeddingSetup } from "./wedding-setup";
import { redirect } from "next/navigation";
import { getUser } from "@/server/auth/sessions";
import { getWeddingContext } from "@/modules/weddings/weddings";

export default async function OnboardingPage() {
  const user = await getUser();
  if (!user) redirect("/login");
  const context = await getWeddingContext(user._id);
  if (!context) return <WeddingSetup />;
  const { wedding } = context;
  return (
    <WeddingSetup
      settings={{
        brideName: wedding.brideName,
        groomName: wedding.groomName,
        weddingDate: wedding.weddingDate,
        city: wedding.location?.city ?? "",
        timeZone: wedding.timeZone,
        title: wedding.title ?? "",
        description: wedding.description ?? "",
      }}
    />
  );
}

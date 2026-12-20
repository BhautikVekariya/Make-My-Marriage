import { redirect } from "next/navigation";
import { WeddingSummary } from "./wedding-summary";
import { getUser } from "@/server/auth/sessions";
import { getWeddingContext } from "@/modules/weddings/weddings";

export default async function WorkspacePage() {
  const user = await getUser();
  if (!user) redirect("/login");
  const context = await getWeddingContext(user._id);
  if (!context) redirect("/onboarding");
  const { wedding, membership } = context;
  return (
    <WeddingSummary
      member={{ name: user.name, role: membership.role }}
      wedding={{
        brideName: wedding.brideName,
        groomName: wedding.groomName,
        title: wedding.title,
        description: wedding.description,
        weddingDate: wedding.weddingDate,
        timeZone: wedding.timeZone,
        city:
          wedding.location?.city ||
          wedding.location?.formattedAddress ||
          "Not specified",
      }}
    />
  );
}

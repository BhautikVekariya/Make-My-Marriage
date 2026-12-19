import { redirect } from "next/navigation";
import { FlowForm } from "@/components/account/flow-form";
import { FlowPage } from "@/components/account/flow-page";
import { getUser } from "@/server/auth/sessions";
import { getWeddingContext } from "@/modules/weddings/weddings";

export default async function WorkspacePage() {
  const user = await getUser();
  if (!user) redirect("/login");
  const context = await getWeddingContext(user._id);
  if (!context) redirect("/onboarding");
  const { wedding, membership } = context;
  const date = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(wedding.weddingDate));

  return (
    <FlowPage
      heading={wedding.title ?? `${wedding.brideName} & ${wedding.groomName}`}
    >
      <p className="mt-3">
        {date} · {wedding.location?.city ?? wedding.location?.formattedAddress}
      </p>
      <p className="mt-2 text-sm text-on-surface-variant">
        {membership.role === "ADMIN" ? "Wedding admin" : "Wedding manager"}
      </p>
      <div className="mt-6 rounded-lg bg-ivory p-4">
        <h2 className="font-heading font-semibold">Upcoming events</h2>
        <p className="mt-1 text-sm text-on-surface-variant">
          No events scheduled yet.
        </p>
      </div>
      <FlowForm flow="logout" />
    </FlowPage>
  );
}

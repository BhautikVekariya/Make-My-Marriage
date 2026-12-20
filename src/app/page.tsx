import { getUser } from "@/server/auth/sessions";
import { getWeddingContext } from "@/modules/weddings/weddings";
import type { Metadata } from "next";
import { HomePage } from "@/components/home/home-page";

export const metadata: Metadata = {
  title: "Make My Marriage — Plan together. Celebrate better.",
};

export default async function Home() {
  const user = await getUser();
  const account = user
    ? {
        name: user.name,
        email: user.email,
        member: Boolean(await getWeddingContext(user._id)),
      }
    : null;
  return <HomePage account={account} />;
}

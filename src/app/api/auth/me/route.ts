import { NextResponse } from "next/server";
import { publicUser } from "@/modules/auth/accounts";
import { getWeddingContext } from "@/modules/weddings/weddings";
import { requireUser } from "@/server/auth/sessions";
import { respond } from "@/server/http";

export const GET = respond(async () => {
  const user = await requireUser();
  const context = await getWeddingContext(user._id);
  const wedding = context?.wedding;
  return NextResponse.json(
    {
      data: {
        user: publicUser(user),
        membership: context ? { role: context.membership.role } : null,
        wedding: wedding
          ? {
              id: wedding._id.toString(),
              brideName: wedding.brideName,
              groomName: wedding.groomName,
              weddingDate: wedding.weddingDate,
            }
          : null,
      },
    },
    { headers: { "Cache-Control": "no-store" } },
  );
});

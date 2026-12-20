import "server-only";
export async function sendReset(email: string, token: string) {
  const { RESEND_API_KEY, EMAIL_FROM, NEXT_PUBLIC_APP_URL } = process.env;
  if (!RESEND_API_KEY || !EMAIL_FROM || !NEXT_PUBLIC_APP_URL)
    throw Error("Missing email configuration");
  const link = new URL("/reset-password", NEXT_PUBLIC_APP_URL);
  link.hash = token;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + RESEND_API_KEY,
      "Content-Type": "application/json",
    },
    signal: AbortSignal.timeout(8000),
    body: JSON.stringify({
      from: EMAIL_FROM,
      to: [email],
      subject: "Reset your Make My Marriage password",
      text: `Choose a new password within 30 minutes:\n${link}\n\nIf you didn't request this, ignore this email.`,
    }),
  });
  if (!response.ok) throw Error("Email delivery failed");
}

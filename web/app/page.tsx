import { redirect } from "next/navigation";
import { cookies } from "next/headers";
export default async function LegacyHome() { const locale = (await cookies()).get("codenexus_locale")?.value; redirect(locale === "en" ? "/en" : "/es"); }

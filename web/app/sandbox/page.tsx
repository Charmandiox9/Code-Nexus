import { redirect } from "next/navigation";
import { cookies } from "next/headers";

type Props = {
  searchParams: Promise<{ lang?: string }>;
};

export default async function LegacySandboxPage({ searchParams }: Props) {
  const locale = (await cookies()).get("codenexus_locale")?.value;
  const { lang } = await searchParams;
  const targetLocale = locale === "en" ? "en" : "es";
  const query = lang ? `?lang=${encodeURIComponent(lang)}` : "";
  redirect(`/${targetLocale}/sandbox${query}`);
}

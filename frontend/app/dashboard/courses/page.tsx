import { redirect } from "next/navigation";

/** Learning domains and preview live on the main dashboard. */
export default function CoursesRedirectPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const domain = typeof searchParams.domain === "string" ? searchParams.domain : "";
  const q = domain ? `?domain=${encodeURIComponent(domain)}` : "";
  redirect(`/dashboard${q}`);
}

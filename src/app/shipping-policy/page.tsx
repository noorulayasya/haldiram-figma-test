import TermsAndConditions from "@/components/TermsAndConditions/termAndConditions";
import { getTermsPage } from "@/services/termsAndConditions.service";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getTermsPage("shipping");
  if (!data) notFound();
  return {
    title: data?.seo_title?.value || "Terms & Conditions",
    description: data?.seo_description?.value || "",
    robots: data?.noindex?.value === "true" ? "noindex" : "index",
  };
}

export default async function TermsPage() {
  const data = await getTermsPage("shipping");
  if (!data)
    return <div className="min-h-screen bg-[#FDF0D5] p-10">Loading...</div>;

  return <TermsAndConditions data={data} handle="shipping" />;
}

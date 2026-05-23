import RegisterPageClient from "./RegisterPageClient";
import { resgisterContent } from "@/services/registerContent.service";
import { fetchSiteCopy } from "@/services/siteCopy.service";

export default async function RegisterPage() {
  const [content, siteCopy] = await Promise.all([
    resgisterContent(),
    fetchSiteCopy(),
  ]);

  return <RegisterPageClient content={content} siteCopy={siteCopy} />;
}

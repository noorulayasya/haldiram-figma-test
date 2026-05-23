import LoginCard from "@/components/LogIn/Login";
import LoginGuard from "@/components/LogIn/LoginGuard";
import { loginContent } from "@/services/loginContent.service";
import { fetchSiteCopy } from "@/services/siteCopy.service";
import { Login_Data } from "@/data/constants";

export default async function LoginPage() {
  const [content, siteCopy] = await Promise.all([
    loginContent(),
    fetchSiteCopy(),
  ]);

  return (
    <LoginGuard>
      <LoginCard data={content || Login_Data[0]} siteCopy={siteCopy} />
    </LoginGuard>
  );
}

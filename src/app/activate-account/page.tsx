import PasswordVerification from "@/components/ActivateAccount/PasswordVerification";
import { activeAccount } from "@/services/activeAccount.service";

export default async function Page() {
  const data = await activeAccount();
  const storeData = data?.metaobjects?.nodes?.[0] || null;

  return <PasswordVerification serverStoreData={storeData} />;
}

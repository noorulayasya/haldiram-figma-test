import ErrorPage from "@/components/ErrorPage/ErrorPage";
import { getPaymentFailedPage } from "@/services/paymentFailure.service";
import { paymentFailedWrapper } from "@/utils/paymentFailedWrapper";
import { ErrorPageData } from "@/types/types";

export default async function PaymentFailure() {
  const failureData = await getPaymentFailedPage();

  const pageData = paymentFailedWrapper(failureData);

  return <ErrorPage {...pageData} pageType="payment_failed" />;
}

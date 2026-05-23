import ContactComp from "@/components/ContactComp/ContactComp";
import { getContactUs } from "@/services/contactUs.service";
import { contactPageWrapper } from "@/utils/contactPageWrapper";
import { notFound } from "next/navigation";

const ContactUs = async () => {
  const data = await getContactUs();
  if (!data) notFound();
  const ContactUsData = contactPageWrapper(data);

  return (
    <div>
      <ContactComp ContactUsData={ContactUsData} />
    </div>
  );
};

export default ContactUs;

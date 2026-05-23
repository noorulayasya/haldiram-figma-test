// @ts-nocheck
"use client";

import { useEffect, useState } from "react";
import Button from "@/components/Button/Button";
import Map from "@/components/ContactMap/map";
import Link from "next/link";
import { submitContactForm } from "@/services/contact.service";
import { submitBulkOrderForm } from "@/services/bulkOrder.service";
import { submitCustomerFeedbackForm } from "@/services/customerFeedback.service";
import PopupNotification from "../PopNotification/PopNotification";
import Breadcrumb from "../Breadcrumb/Breadcrumb";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { renderRichText } from "@/utils/richText";
import FranchiseEnquiryTab from "../ContactComponent/FranchiseEnquiryTab";
import BulkOrderTab from "../ContactComponent/BulkOrderTab";
import CustomerFeedbackTab from "../ContactComponent/CustomerFeedbackTab";
import EnquireNowTab from "../ContactComponent/EnquireNowTab";
import { enquirySchema } from "@/validation/registrationForm";

function ContactComp({ ContactUsData }: any) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [formData, setFormData] = useState({
    full_name: "",
    email_address: "",
    mobile_number: "",
    enquiry_message: "",
  });

  const [bulkFormData, setBulkFormData] = useState({
    full_name: "",
    email_address: "",
    mobile_number: "",
    enquiry_message: "",
  });

  const [feedbackFormData, setFeedbackFormData] = useState({
    full_name: "",
    email_address: "",
    mobile_number: "",
    enquiry_message: "",
  });

  const [errors, setErrors] = useState<any>({});
  const [BulkOrderErrors, setBulkOrdererrors] = useState<any>({});
  const [FeedBackError, setFeedBackError] = useState<any>({});
  const [formDataPop, setDataFormPop] = useState<any>({
    show: false,
    message: "",
    type: "",
  });
  const [BulkOrderDataPop, setBulkOrderDataPop] = useState<any>({
    show: false,
    message: "",
    type: "",
  });

  const [FeedbackPop, setFeedbackPop] = useState<any>({
    show: false,
    message: "",
    type: "",
  });

  const getKey = (handle: string) => handle.replace(/-/g, "_");

  const validateForm = () => {
    const newErrors: any = {};

    if (!formData.full_name.trim()) {
      newErrors.full_name = "Name is required";
    }

    if (!formData.email_address.match(/^\S+@\S+\.\S+$/)) {
      newErrors.email_address = "Please enter a valid email Address";
    }

    if (!formData.mobile_number.match(/^[0-9]{10}$/)) {
      newErrors.mobile_number = "Please enter a valid mobile number";
    }

    if (!formData.enquiry_message.trim()) {
      newErrors.enquiry_message = "Message required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const BulkOrdervalidateForm = () => {
    const newErrors: any = {};

    if (!bulkFormData.full_name || !bulkFormData.full_name.trim()) {
      newErrors.full_name = "Name is required";
    }

    if (
      !bulkFormData.email_address ||
      !/^\S+@\S+\.\S+$/.test(bulkFormData.email_address)
    ) {
      newErrors.email_address = "Please enter a valid email Address";
    }

    if (
      !bulkFormData.mobile_number ||
      !/^[0-9]{10}$/.test(bulkFormData.mobile_number)
    ) {
      newErrors.mobile_number = "Please enter a mobile number";
    }

    if (!bulkFormData.enquiry_message || !bulkFormData.enquiry_message.trim()) {
      newErrors.enquiry_message = "Message required";
    }

    setBulkOrdererrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const FeedbackvalidateForm = () => {
    const newErrors: any = {};

    if (!feedbackFormData.full_name || !feedbackFormData.full_name.trim()) {
      newErrors.full_name = "Name is required";
    }

    if (
      !feedbackFormData.email_address ||
      !/^\S+@\S+\.\S+$/.test(feedbackFormData.email_address)
    ) {
      newErrors.email_address = "Please enter a valid email Address";
    }

    if (
      !feedbackFormData.mobile_number ||
      !/^[0-9]{10}$/.test(feedbackFormData.mobile_number)
    ) {
      newErrors.mobile_number = "Please Enter a valid mobile number";
    }

    if (
      !feedbackFormData.enquiry_message ||
      !feedbackFormData.enquiry_message.trim()
    ) {
      newErrors.enquiry_message = "Message required";
    }

    setFeedBackError(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const res = await submitContactForm(formData);

      if (res.errors?.length) {
        throw new Error(res.errors[0].message);
      }

      if (res.data?.metaobjectCreate?.userErrors?.length) {
        throw new Error(res.data.metaobjectCreate.userErrors[0].message);
      }

      const created = res?.data?.metaobjectCreate?.metaobject;

      if (!created) {
        throw new Error("Metaobject not created");
      }

      setDataFormPop({
        show: true,
        message: "Thank you for Contacting Us",
        type: "success",
      });
      setFormData({
        full_name: "",
        email_address: "",
        mobile_number: "",
        enquiry_message: "",
      });
    } catch (error) {
      setDataFormPop({
        show: true,
        message: "Something went wrong",
        type: "error",
      });
    }
  };
  const handleBulkSubmit = async (e: any) => {
    e.preventDefault();

    const isValid = BulkOrdervalidateForm();

    if (!isValid) return;

    try {
      const res = await submitBulkOrderForm(bulkFormData);

      if (res.errors?.length) {
        throw new Error(res.errors[0].message);
      }

      if (res.data?.metaobjectCreate?.userErrors?.length) {
        throw new Error(res.data.metaobjectCreate.userErrors[0].message);
      }

      const created = res?.data?.metaobjectCreate?.metaobject;

      if (!created) {
        throw new Error("Metaobject not created");
      }

      setBulkOrderDataPop({
        show: true,
        message: "Bulk order submitted successfully",
        type: "success",
      });

      setBulkFormData({
        full_name: "",
        email_address: "",
        mobile_number: "",
        enquiry_message: "",
      });
    } catch (error) {
      setBulkOrderDataPop({
        show: true,
        message: "Something went wrong",
        type: "error",
      });
    }
  };

  const handleFeedbackSubmit = async (e: any) => {
    e.preventDefault();

    const isValid = FeedbackvalidateForm();

    if (!isValid) return;

    try {
      const res = await submitCustomerFeedbackForm(feedbackFormData);

      if (res.errors?.length) {
        throw new Error(res.errors[0].message);
      }

      if (res.data?.metaobjectCreate?.userErrors?.length) {
        throw new Error(res.data.metaobjectCreate.userErrors[0].message);
      }

      const created = res?.data?.metaobjectCreate?.metaobject;

      if (!created) {
        throw new Error("Metaobject not created");
      }

      setFeedbackPop({
        show: true,
        message: "Thank you for your feedback",
        type: "success",
      });

      setFeedbackFormData({
        full_name: "",
        email_address: "",
        mobile_number: "",
        enquiry_message: "",
      });
    } catch (error) {
      setFeedbackPop({
        show: true,
        message: "Something went wrong",
        type: "error",
      });
    }
  };

  const [selectedTab, setSelectedTab] = useState("");
  const apiData = ContactUsData || {};

  const enquireTab = apiData?.tabs?.find((tab) => tab.tabKey === "enquire_now");
  const bulkOrderTab = apiData?.tabs?.find(
    (tab) => tab.tabKey === "bulk_order"
  );
  const feedbackTab = apiData?.tabs?.find(
    (tab) => tab.tabKey === "customer_feedback"
  );
  const franchiseTab = apiData?.tabs?.find(
    (tab) => tab.tabKey === "franchise_enquiry"
  );

  useEffect(() => {
    const tabs = apiData?.tabs;

    if (!Array.isArray(tabs) || tabs.length === 0) {
      setSelectedTab("");
      return;
    }

    const tabFromURL = searchParams.get("tab");

    if (tabFromURL) {
      const match = tabs.find((tab) => tab.tabKey === tabFromURL);

      if (match) {
        setSelectedTab(match.tabKey);
        return;
      }
    }

    // fallback: API default tab
    const defaultTab = apiData?.defaultTab;

    if (defaultTab) {
      const match = tabs.find((tab) => tab.tabKey === defaultTab);

      if (match) {
        setSelectedTab(match.tabKey);
        return;
      }
    }

    // final fallback
    setSelectedTab(tabs[0]?.tabKey ?? "");
  }, [apiData, searchParams]);

  return (
    <>
      {apiData && (
        <div className="flex flex-col justify-center gap-3">
          <div className="max-width-container flex flex-col justify-center gap-3">
            <div className="mt-2 flex w-full justify-center md:justify-start">
              <div className="w-fit">
                <Breadcrumb />
              </div>
            </div>
            <div className="flex w-full justify-center py-6">
              <div className="grid w-full max-w-7xl grid-cols-4 gap-2.5 px-4 lg:flex lg:gap-6 lg:px-0">
                {apiData?.tabs?.length > 0 &&
                  apiData?.tabs?.map((tab, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setSelectedTab(tab.tabKey);
                        router.replace(`${pathname}?tab=${tab.tabKey}`, {
                          scroll: false,
                        });
                      }}
                      className={`flex h-21 w-full cursor-pointer flex-col items-center justify-center rounded-xl border p-3 transition-all duration-300 lg:h-31.25 lg:w-[303.5px] lg:gap-2.5 ${
                        selectedTab === tab.tabKey
                          ? "border-[#AF431D] bg-[#751E00] text-[#FFEBD3] lg:bg-[#AF431D]"
                          : "border-[#AF431D]/33 bg-[#FFF6EC] text-[#AF431D] lg:bg-white"
                      }`}
                    >
                      <img
                        src={
                          selectedTab === tab.tabKey ? tab.activeIcon : tab.icon
                        }
                        className="h-8.75! w-8.75"
                        alt={tab.tabLabel}
                      />

                      <span className="text-center text-[10px] leading-tight font-medium tracking-wider uppercase lg:text-[14px]!">
                        {tab.tabLabel}
                      </span>
                    </button>
                  ))}
              </div>
            </div>
          </div>

          <div
            className={`grid w-full ${
              selectedTab === "enquire_now"
                ? "max-w-8xl lg:grid-cols-1"
                : "lg:grid-cols-1"
            }`}
          >
            {selectedTab === "enquire_now" && enquireTab && (
              <EnquireNowTab
                tabData={enquireTab}
                handleSubmit={handleSubmit}
                // handleChange={handleChange}
                formData={formData}
                errors={errors}
                formDataPop={formDataPop}
                setDataFormPop={setDataFormPop}
                setErrors={setErrors} // ADD THIS
                setFormData={setFormData} // ADD THIS
              />
            )}

            {selectedTab === "bulk_order" && bulkOrderTab && (
              <BulkOrderTab
                tabData={bulkOrderTab}
                formData={bulkFormData}
                setFormData={setBulkFormData}
                handleSubmit={handleBulkSubmit}
                errors={BulkOrderErrors}
                setErrors={setBulkOrdererrors}
                BulkOrderDataPop={BulkOrderDataPop}
                setBulkOrderDataPop={setBulkOrderDataPop}
              />
            )}

            {selectedTab === "customer_feedback" && feedbackTab && (
              <CustomerFeedbackTab
                tabData={feedbackTab}
                formData={feedbackFormData}
                setFormData={setFeedbackFormData}
                handleSubmit={handleFeedbackSubmit}
                errors={FeedBackError}
                setErrors={setFeedBackError}
                FeedbackPop={FeedbackPop}
                setFeedbackPop={setFeedbackPop}
              />
            )}

            {selectedTab === "franchise_enquiry" && franchiseTab && (
              <FranchiseEnquiryTab tabData={franchiseTab} />
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default ContactComp;

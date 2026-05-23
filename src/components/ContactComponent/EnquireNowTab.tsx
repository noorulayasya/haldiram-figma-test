//@ts-nocheck

"use client";

import { useState } from "react";
import Button from "../Button/Button";
import PopupNotification from "../PopNotification/PopNotification";
// import Map from "@/components/ContactMap/map";
import { renderRichText } from "@/utils/richText";
import { enquirySchema } from "@/validation/registrationForm";

import dynamic from "next/dynamic";

const Map = dynamic(() => import("@/components/ContactMap/map"), {
  ssr: false,
  loading: () => (
    <div className="mt-10 text-sm text-gray-500">Loading map...</div>
  ),
});

function EnquireNowTab({
  tabData,
  handleSubmit,
  formData,
  errors,
  formDataPop,
  setDataFormPop,
  setErrors,
  setFormData,
}: any) {
  const [selectedHeading, setSelectedHeading] = useState("CORPORATE OFFICE");

  const getKey = (handle: string) => handle.replace(/-/g, "_");

  const dataDescription = tabData?.description;
  const dataDescriptionParse = JSON.parse(dataDescription);
  const sentence = dataDescriptionParse.children[0].children[0].value;

  const handleChange = (key: string, value: string) => {
    let cleanedValue = value;

    if (key === "full_name") {
      cleanedValue = value.replace(/[^a-zA-Z\s]/g, "");

      if (cleanedValue.length > 25) {
        setErrors((prev: any) => ({
          ...prev,
          [key]: "Max 25 characters allowed",
        }));
        return;
      }
    }

    if (key === "mobile_number") {
      cleanedValue = value.replace(/[^0-9]/g, "");

      if (cleanedValue.length > 10) return;

      setFormData((prev: any) => ({
        ...prev,
        [key]: cleanedValue,
      }));

      if (cleanedValue.length > 0 && /^[1-5]/.test(cleanedValue)) {
        setErrors((prev: any) => ({
          ...prev,
          [key]: "Please Enter Valid Mobile Number",
        }));
        return;
      }
    }

    if (key === "enquiry_message") {
      if (value.length > 500) {
        setErrors((prev: any) => ({
          ...prev,
          [key]: "Max 500 characters allowed",
        }));
        return;
      }
      cleanedValue = value;
    }

    const updatedData = { ...formData, [key]: cleanedValue };
    setFormData(updatedData);

    const keyMap: Record<string, string> = {
      full_name: "fullName",
      email_address: "email",
      mobile_number: "mobile",
      enquiry_message: "message",
    };

    const validationData = {
      fullName: updatedData.full_name || "",
      email: updatedData.email_address || "",
      mobile: updatedData.mobile_number || "",
      message: updatedData.enquiry_message || "",
    };

    const result = enquirySchema.safeParse(validationData);

    setErrors((prev: any) => {
      const newErrors = { ...prev };
      const zodKey = keyMap[key];

      if (!result.success) {
        const fieldErrors = result.error.flatten().fieldErrors;
        const errorMessage =
          fieldErrors[zodKey as keyof typeof fieldErrors]?.[0];

        if (errorMessage) {
          newErrors[key] = errorMessage;
        } else {
          delete newErrors[key];
        }
      } else {
        return {};
      }

      return newErrors;
    });
  };

  const dataComplaint = tabData?.formReference?.complaintText;
  const dataComplaintParse = JSON.parse(dataComplaint);

  const safeHtml = renderRichText(dataComplaintParse)
    .replace(/\s*target="[^"]*"/gi, "")
    .replace(/<a\b/gi, '<a target="_self"');

  return (
    <div className="max-width-container flex w-full flex-col overflow-hidden xl:flex-row">
      {/* LEFT BLOCK */}
      <div className="order-2 w-full px-3 py-15 lg:order-none lg:px-0 lg:pr-20! xl:w-[55%]!">
        <div className="w-full pb-5 lg:w-[50%]">
          <h2 className="text-[24px] font-normal text-[#AF431D] lg:text-[32px]!">
            {tabData?.title}
          </h2>

          <p className="mt-2 text-[15px] text-[#797979] md:text-[#330806] lg:text-[18px]">
            {/* {tabData?.description} */}
            {sentence || " "}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {tabData?.information?.map((items, index) => (
            <div key={index} className="flex items-center gap-4">
              <img
                src={items.icon}
                className="h-[40px] w-[40px] lg:h-[52px] lg:w-[52px]"
                alt="icons"
              />
              <div>
                <p className="text-[14px]! text-[#797979] lg:text-[15px]!">
                  {items.title}
                </p>
                <span className="text-[16px] font-normal text-[#1E1E1E] lg:text-[18px]!">
                  {items.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* OFFICE LINKS */}
        <div className="mt-8 flex flex-wrap gap-2.5 text-[12px] uppercase lg:mt-10 lg:gap-2.5">
          {tabData?.offices.map((item, index) => (
            <p
              key={index}
              onClick={() => setSelectedHeading(item?.label)}
              className={`cursor-pointer border-b-[2.2px] pb-[6.61px] text-[14.31px] text-[#AF431D] md:border-b-2 md:pb-[5.5px] md:text-[#922637] lg:border-b-2 lg:pb-[5.5px] ${
                selectedHeading == item?.label
                  ? "border-b-[#AF431D] md:border-b-[#9B0000] lg:border-b-[#9B0000]"
                  : "border-b-[#FFEBD3] md:border-b-[#D0622354] lg:border-b-[#D0622354]"
              }`}
            >
              {item?.label}
            </p>
          ))}
        </div>

        <Map
          selectedOffice={selectedHeading}
          className="mt-10 md:mt-8 lg:mt-8"
        />
      </div>

      {/* RIGHT FORM BLOCK */}
      <div className="order-1 w-full bg-[#FFF1E6] px-4 py-8 md:order-none md:px-10 md:py-15 lg:pr-30 xl:max-w-[775px]">
        <div className="w-full lg:w-[60%]">
          <h2 className="text-[24px] font-normal text-[#AF431D] lg:text-[32px]!">
            {tabData?.formReference?.title}
          </h2>

          <p className="mt-2 text-[16px] text-[#797979] lg:text-[18px]! lg:text-[#330806]">
            {sentence}
          </p>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="mt-5 mb-5 w-full space-y-5 rounded-2xl bg-white p-4 lg:mt-10 lg:mb-0 lg:p-6"
        >
          {/* INPUT FIELDS */}
          {tabData?.formFields
            ?.filter((field) => field.handle !== "enquiry-message")
            .map((field) => {
              const key = getKey(field.handle);

              return (
                <div key={field.id} className="flex flex-col gap-2 text-[15px]">
                  <label>{field.label}</label>

                  <input
                    type={field.fieldType || "text"}
                    placeholder={field.placeholder}
                    value={formData[key] || ""}
                    onChange={(e) => handleChange(key, e.target.value)}
                    className="rounded-lg bg-[#F8F8F8] p-3 outline-none"
                  />

                  {errors[key] && (
                    <span className="text-sm text-red-500">{errors[key]}</span>
                  )}
                </div>
              );
            })}

          {/* MESSAGE FIELD */}
          {tabData?.formFields
            ?.filter((field) => field.handle === "enquiry-message")
            .map((field) => (
              <div key={field.id} className="flex flex-col gap-2 text-[15px]">
                <label>{field.label}</label>

                <textarea
                  className="h-32 rounded-lg bg-[#F8F8F8] p-3 lg:h-40"
                  placeholder={field.placeholder || "Type here"}
                  value={formData.enquiry_message}
                  onChange={(e) =>
                    handleChange("enquiry_message", e.target.value)
                  }
                />

                {errors.enquiry_message && (
                  <span className="text-sm text-red-500">
                    {errors.enquiry_message}
                  </span>
                )}
              </div>
            ))}

          {/* SUBMIT BUTTON */}
          <Button
            type="submit"
            variant="primary"
            className="w-full cursor-pointer text-[16px] lg:text-[20px]!"
          >
            {tabData?.formReference?.buttonSumit}
          </Button>
        </form>
        <PopupNotification
          show={formDataPop.show}
          message={formDataPop.message}
          type={formDataPop.type}
          onClose={() => {
            setDataFormPop((prev: any) => ({ ...prev, show: false }));
          }}
        />

        {/* FOOTER TEXT */}
        <div className="complaintText mt-8 hidden text-center text-[18px] tracking-wider md:block lg:mt-10">
          <div
            dangerouslySetInnerHTML={{
              __html: safeHtml,
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default EnquireNowTab;

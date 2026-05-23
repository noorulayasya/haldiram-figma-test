"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import InputField from "@/components/InputField/inputField";
import {
  registerSchema,
  RegisterFormValues,
} from "@/validation/registrationForm";
import { useState, useMemo } from "react";
import PopupNotification from "@/components/PopNotification/PopNotification";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import { registerCustomer } from "@/services/registration/registration.service";
import { ResgisterContentWrapper } from "@/utils/registerContentWrapper";
import { renderRichText } from "@/utils/richText";
import { Domains } from "@/validation/invalidaDomain";
import { getCopy } from "@/utils/common.utils";
import type { SiteDictionary } from "@/types/types";

interface Props {
  content: any;
  siteCopy: SiteDictionary;
}

export default function RegisterPageClient({ content, siteCopy }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
  });

  const [RegisterPop, setRegisterPop] = useState({
    show: false,
    message: "",
    type: "" as "success" | "error" | "",
  });

  const [inValidDomainError, setinValidDomainError] = useState("");

  const ContentData = useMemo(
    () => ResgisterContentWrapper(content),
    [content]
  );

  const invalidDomainCheck = (value: string) => {
    if (!value) return;
    const domain = value.split("@")[1]?.toLowerCase().trim();
    if (!domain) return;
    return Domains.includes(domain);
  };

  const onSubmit = async (data: RegisterFormValues) => {
    if (invalidDomainCheck(data.email)) {
      setinValidDomainError(
        getCopy(siteCopy, "custom.temp_email_error_message")
      );
      return;
    }

    try {
      await registerCustomer({
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.mobile,
      });

      reset();

      setRegisterPop({
        show: true,
        message: getCopy(siteCopy, "custom.account_invited"),
        type: "success",
      });
    } catch (error: any) {
      let message = "";

      if (error.errorCode === "account_enabled") {
        message = getCopy(siteCopy, "custom.account_enabled");
      } else if (error.errorCode === "account_invited") {
        message = getCopy(siteCopy, "custom.account_invited");
      } else if (error.message.includes("Phone has already been taken")) {
        message = "Phone Number has already been taken";
      }

      setRegisterPop({
        show: true,
        message: message || error.message,
        type: "error",
      });
    }
  };

  const handleChange = () => {
    setinValidDomainError("");
  };

  const linkDes = useMemo(() => {
    try {
      if (ContentData?.loginPromptText?.value) {
        return JSON.parse(ContentData.loginPromptText.value);
      }
    } catch (e) {
      console.error("Invalid JSON in loginPromptText", e);
    }
    return null;
  }, [ContentData]);

  const safeHtml = renderRichText(linkDes)
    .replace(/target="[^"]*"/g, 'target="_self"')
    .replace(/<a /g, "<a ");

  return (
    <>
      {/* Breadcrumb */}
      <div className="max-width-container mt-3.5! mb-9.25! flex w-full justify-center md:mb-9! md:justify-start lg:block lg:justify-start">
        <span className="inline-block">
          <Breadcrumb />
        </span>
      </div>

      <div className="bg-[#FFF1E6]">
        <main className="max-width-container bg-[#FFF1E6] pl-0!">
          <div className="flex min-h-249 items-center justify-center px-4 md:px-0 lg:min-h-274">
            <section className="w-full max-w-126">
              {/* Heading */}
              <div className="w-full px-7.5 text-center lg:text-start">
                {ContentData?.heading?.value && (
                  <h2 className="mb-3.5 text-[#AF431D] md:mb-3">
                    {ContentData?.heading?.value}
                  </h2>
                )}
                {ContentData?.subheading?.value && (
                  <p className="text-center text-[16px] text-[#797979] md:text-left md:text-[18px] lg:text-[#330806]">
                    {ContentData?.subheading?.value}
                  </p>
                )}
              </div>

              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="mt-8 space-y-5 rounded-xl bg-[#FFFFFF] px-5 py-8 md:mt-10 md:rounded-[18px] md:px-8 md:py-8"
              >
                <InputField
                  classname="text-[15px] text-[#1E1E1E]"
                  label={ContentData?.firstNameLabel?.value}
                  placeholder={ContentData?.firstNamePlaceholder?.value}
                  type="text"
                  name="firstName"
                  register={register("firstName")}
                  error={errors.firstName?.message}
                />
                <InputField
                  classname="text-[15px] text-[#1E1E1E]"
                  label={ContentData?.lastNameLabel?.value}
                  placeholder={ContentData?.lastNamePlaceholder?.value}
                  type="text"
                  name="lastName"
                  register={register("lastName")}
                  error={errors.lastName?.message}
                />
                <InputField
                  classname="text-[15px] text-[#1E1E1E]"
                  label={ContentData?.mobileLabel?.value}
                  placeholder={ContentData?.mobilePlaceholder?.value}
                  type="text"
                  name="mobile"
                  register={register("mobile")}
                  error={errors.mobile?.message}
                />
                <InputField
                  classname="text-[15px] text-[#1E1E1E]"
                  label={ContentData?.emailLabel?.value}
                  placeholder={ContentData?.emailPlaceholder?.value}
                  type="email"
                  name="email"
                  register={register("email")}
                  error={errors.email?.message}
                  EmailError={inValidDomainError}
                  handleChange={handleChange}
                />

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full cursor-pointer rounded-lg bg-[#AF431D] py-3 text-[16px] tracking-widest text-white transition hover:bg-orange-700 focus:ring-2 focus:ring-orange-500 focus:outline-none disabled:opacity-50 lg:text-[20px]"
                >
                  {isSubmitting
                    ? "Creating Account..."
                    : `${ContentData?.registerButtonText?.value}`}
                </button>
              </form>

              {linkDes && (
                <div
                  id="resgiterLink"
                  className="mt-8! text-center text-[15px] md:mt-10! md:text-[18px] md:leading-[150%] md:font-normal md:tracking-[4%]"
                >
                  <span
                    dangerouslySetInnerHTML={{
                      __html: safeHtml,
                    }}
                  />
                </div>
              )}
            </section>

            {RegisterPop.show && (
              <PopupNotification
                show={RegisterPop.show}
                message={RegisterPop.message}
                type={RegisterPop.type}
                onClose={() =>
                  setRegisterPop((prev) => ({ ...prev, show: false }))
                }
              />
            )}
          </div>
        </main>
      </div>
    </>
  );
}

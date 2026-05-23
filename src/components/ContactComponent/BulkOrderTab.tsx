//@ts-nocheck
"use client";
import { enquirySchema } from "@/validation/registrationForm";
import Button from "../Button/Button";
import PopupNotification from "../PopNotification/PopNotification";

function BulkOrderTab({
  tabData,
  formData,
  setFormData,
  handleSubmit,
  errors = {},
  setErrors,
  BulkOrderDataPop,
  setBulkOrderDataPop,
}: any) {
  const getKey = (handle: string) => handle.replace(/-/g, "_");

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

  const sortedFields = (tabData?.formFields || [])
    .slice()
    .sort((a: any, b: any) => a.order - b.order);

  const nonEnquiryFields = sortedFields.filter(
    (f: any) => f.handle !== "enquiry-message"
  );

  const firstTwoFields = nonEnquiryFields.slice(0, 2);

  const remainingFields = nonEnquiryFields.slice(2);

  const enquiryField = sortedFields.find(
    (f: any) => f.handle === "enquiry-message"
  );

  const data = JSON.parse(tabData.description);
  const sentence = data.children[0].children[0].value;

  return (
    <div className="bg-[#FFF1E6]">
      <div className="max-width-container w-full px-5! py-10 xl:px-65!">
        {/* Header */}
        <div className="w-full pb-2 lg:w-[50%]">
          <h2 className="text-[26px] font-normal text-[#AF431D] lg:text-[32px]!">
            {tabData?.title}
          </h2>

          <p className="mt-2 text-[15px] text-[#797979] lg:text-[18px]! lg:text-[#330806]">
            {sentence}
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-10 w-full space-y-5 rounded-2xl bg-white p-6"
        >
          {firstTwoFields.length > 0 && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {firstTwoFields.map((field: any) => {
                const key = getKey(field.handle);

                return (
                  <div
                    key={field.id}
                    className="flex flex-col gap-2 text-[15px]"
                  >
                    <label>{field.label}</label>

                    <input
                      type={field.fieldType}
                      placeholder={field.label}
                      value={formData[key] || ""}
                      onChange={(e) => handleChange(key, e.target.value)}
                      className="rounded-lg bg-[#F8F8F8] p-3 outline-none"
                    />

                    {errors?.[key] && (
                      <span className="text-sm text-red-500">
                        {errors?.[key]}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Remaining Fields */}
          {remainingFields.map((field: any) => {
            const key = getKey(field.handle);

            return (
              <div key={field.id} className="flex flex-col gap-2 text-[15px]">
                <label>{field.label}</label>

                <input
                  type={field.fieldType}
                  placeholder={field.label}
                  value={formData[key] || ""}
                  onChange={(e) => handleChange(key, e.target.value)}
                  className="rounded-lg bg-[#F8F8F8] p-3 outline-none"
                />

                {errors?.[key] && (
                  <span className="text-sm text-red-500">{errors[key]}</span>
                )}
              </div>
            );
          })}

          {/* Enquiry Message */}
          {enquiryField && (
            <div className="flex flex-col gap-2 text-[15px]">
              <label>{enquiryField.label}</label>

              <textarea
                placeholder={enquiryField.label}
                value={formData.enquiry_message || ""}
                onChange={(e) =>
                  handleChange("enquiry_message", e.target.value)
                }
                className="h-40 rounded-lg bg-[#F8F8F8] p-3 outline-none"
              />

              {errors?.enquiry_message && (
                <span className="text-sm text-red-500">
                  {errors.enquiry_message}
                </span>
              )}
            </div>
          )}

          {/* Submit Button */}
          <div className="flex justify-end">
            <Button
              variant="primary"
              type="submit"
              className="cursor-pointer text-[16px]! uppercase md:w-full md:max-w-66 md:px-7! md:py-3.5! md:text-[20px]! md:leading-6 md:font-normal md:tracking-[0.8px]"
            >
              {tabData?.formReference?.buttonSumit}
            </Button>
          </div>
        </form>
        <PopupNotification
          show={BulkOrderDataPop.show}
          message={BulkOrderDataPop.message}
          type={BulkOrderDataPop.type}
          onClose={() => {
            setBulkOrderDataPop((prev: any) => ({ ...prev, show: false }));
          }}
        />
      </div>
    </div>
  );
}

export default BulkOrderTab;

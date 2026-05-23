import React from "react";
import { renderRichText } from "../../utils/richText";
import _get from "lodash/get";
import Breadcrumb from "../Breadcrumb/Breadcrumb";

interface TermsPageProps {
  data: {
    heading: { value: string };
    content: { value: string };
  } | null;
  handle?: string;
}

const TermsAndConditions: React.FC<TermsPageProps> = ({ data, handle }) => {
  if (!data) return null;

  const validHandles = ["privacy", "terms", "shipping", "returns"];
  const wrapperClass = validHandles.includes(handle || "")
    ? `${handle}-wrapper`
    : "";

  const mainheading = _get(data, "heading.value", "");
  const descriptionData = _get(data, "content.value", "");

  const htmlContent = React.useMemo(() => {
    try {
      if (!descriptionData) return "";
      const parsedJSON = JSON.parse(descriptionData);
      return renderRichText(parsedJSON);
    } catch (error) {
      console.error("Rendering error:", error);
      return "";
    }
  }, [descriptionData]);

  return (
    <>
      <div className="max-width-container mt-3! flex w-full justify-center md:mt-3.5! md:justify-start lg:mt-3.5! lg:block lg:justify-start">
        <span className="inline-block">
          <Breadcrumb />
        </span>
      </div>
      <div className="">
        <div className="max-width-container">
          {/* Header */}
          <div className="w-full bg-white pt-8 pb-8 md:pt-13.25 md:pb-18.5">
            <div className="mx-auto max-w-5xl px-12.5">
              <h2
                id="terms-mainHeading"
                className="text-center font-normal tracking-[0%] text-[#AF431D] md:text-[32px] md:leading-[112%] md:tracking-[1.61%]"
              >
                {mainheading}
              </h2>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="min-h-full bg-[#FFF1E6] md:bg-[#FFEBD3]">
          <div className="max-width-container">
            <div className="flex justify-center py-4 md:py-0">
              <div className="md:max-w-319 md:py-16">
                <div className="rounded-2xl bg-white">
                  <div
                    className={`terms-content-wrapper ${wrapperClass} px-3 py-6 md:px-10 md:pt-3.5 md:pb-16`}
                    dangerouslySetInnerHTML={{ __html: htmlContent }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TermsAndConditions;

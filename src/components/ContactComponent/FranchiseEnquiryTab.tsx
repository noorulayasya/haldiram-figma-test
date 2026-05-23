import { renderRichText } from "@/utils/richText";

function FranchiseEnquiryTab({ tabData }: any) {
  const data = JSON.parse(tabData.description);
  const description = data?.children[0]?.children[0]?.value;

  const safeHtml = renderRichText(data)
    .replace(/\s*target="[^"]*"/gi, "")
    .replace(/<a\b/gi, '<a target="_self"');

  return (
    <div className="bg-[#FFF1E6]">
      <div className="max-width-container flex w-full items-center justify-center px-5! py-10 xl:px-80!">
        <div className="flex min-h-107.5 flex-col items-center justify-center gap-8 rounded-xl bg-white p-6 text-center lg:w-191!">
          <div className="h-12 w-12">
            <img
              src={tabData?.notice?.icon}
              className="h-full w-full object-contain"
              alt=""
            />
          </div>

          <h2 className="mb-3 text-[26px] font-semibold text-orange-700 lg:text-[32px]!">
            {tabData?.title}
          </h2>
          <div id="franchiseDescription" className="w-full lg:w-[75%]">
            <div dangerouslySetInnerHTML={{ __html: safeHtml }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default FranchiseEnquiryTab;

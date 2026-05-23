import Heading from "../Heading/Heading";
import IconCard from "../Card/IconCard";
import Button from "../Button/Button";
import { giftingFeatures } from "@/services/giftingFeatures.service";
import { transformGiftingFeatures } from "@/utils/giftingFeaturesResponse";

interface Props {
  heading?: string;
  subHeading?: string;
  ctaText?: string;
  ctaUrl?: string;
  disableLink?: boolean;
}
export default async function WhyGiftWithHaldiramsSection({
  heading,
  subHeading,
  ctaText,
  ctaUrl,
}: Props) {
  const data = await giftingFeatures();
  const formattedCards = transformGiftingFeatures(data);

  return (
    <>
      {!data ? (
        <p className="h-75"></p>
      ) : (
        <section className="mb-[72px] bg-white">
          <div className="mx-auto flex flex-col gap-11 pr-4 pl-3.5 text-center md:w-full md:max-w-[682.48px] md:gap-0">
            <Heading
              level={2}
              className="text-default mx-auto leading-[112%] font-normal tracking-[0%] lg:w-full lg:max-w-93"
            >
              {heading}
            </Heading>

            <div className="flex flex-col gap-8 md:gap-0">
              <p className="mx-auto max-w-2xl px-3.5 text-[16px] leading-[132%] font-medium tracking-[1.28px] md:mt-3 md:mb-16 md:w-full md:max-w-93 md:px-0 md:text-[18px]!">
                {subHeading}
              </p>

              <div className="mx-auto grid max-w-65.25 grid-cols-2 justify-items-center gap-x-9.25 gap-y-4.5 md:mb-16 md:flex md:grid-cols-4 md:justify-center md:px-0 lg:max-w-[682.48px] lg:gap-18 lg:gap-y-0">
                {formattedCards?.map((card) => (
                  <IconCard
                    key={card.id}
                    data={{
                      label: card.label,
                      imageUrl: card.imageUrl,
                    }}
                    size="large"
                    hasOutline={false}
                    extraClass="!gap-2.5 md:!gap-[16.49px] uppercase md:flex-none max-w-[112px] w-full max-h-[144px] h-full md:max-w-[124px] md:max-h-[168px]"
                    extraTitleClass="!font-normal md:capitalize uppercase !tracking-[0.12em] md:!tracking-[0.04em] !text-[14px]/[142%] md:!text-[16px]/[134%]"
                    disableNavigation={true}
                    extraImageContainerClass="mb-0! md:mb-0"
                    customSize="md:w-[100px] md:h-[100px] lg:w-[110px] lg:h-[110px] w-23.5 h-23.5"
                  />
                ))}
              </div>
            </div>

            {ctaUrl && (
              <div className="flex justify-center">
                <Button
                  variant="primary"
                  href={ctaUrl}
                  className="bg-[#AF431D] px-6 py-3 text-[14px] leading-[100%] font-medium tracking-[0.04em]! text-white uppercase md:px-7 md:py-3.5 md:text-[20px] md:leading-[120%] md:font-normal"
                >
                  {ctaText}
                </Button>
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}

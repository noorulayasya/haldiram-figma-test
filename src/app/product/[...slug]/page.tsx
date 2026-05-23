import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import PDPSectionNavigation from "@/components/PDPSectionNavigation/PDPSectionNavigation";
import MediaGalleryThumbnailSwiper from "@/components/Slider/ModalGalleryThumbnailSwiper";
import { fetchPdpPageData } from "@/services/pdpPageData.service";
import buildPdpNavSections from "@/utils/productsTabWrapper";
import { transformProductData } from "@/utils/transformPDPProductData";
import Heading from "@/components/Heading/Heading";
import PriceAndDiscount from "@/components/PricingAndDiscount/PricingAndDiscount";
import ReadMoreText from "@/components/ReadMoreText/ReadMoreText";
import DeliveryCheck from "@/components/DeliveryCheck/DeliveryCheck";
import QuantitySelectorSection from "@/components/Sections/QuantitySelectorSection";
import NoteCardSection from "@/components/Sections/NoteCardSection";
import InfiniteScroller from "@/components/AnnouncementBar/AnnouncementBar";
import ProductTabs from "@/components/ProductTabs/ProductTabs";
import { fetchPdpSeeMoreHampers } from "@/services/pdpSeeMoreHampers.service";
import { transformTeaserMetaobject } from "@/utils/transformTeaserMetaobject";
import { mapProductTabData } from "@/utils/mapProductTabData";
import ProductActionSection from "@/components/Sections/ProductActionSection";
import { headerAnnouncementBarMessages } from "@/services/headerAnnouncementBar.service";
import { mapAnnouncementsByPlacement } from "@/utils/mapAnnouncementsData";
import { fetchSiteCopy } from "@/services/siteCopy.service";
import SharingIcon from "@/components/SharingIcon/SharingIcon";
import { PDPDropDownData } from "@/utils/PdpDropDownData";
import { notFound } from "next/navigation";
import PackSelectorSticky from "@/components/PackSelectorSticky/PackSelectorSticky";
import StickyTracker from "@/components/StickyTracker/StickyTracker";
import { getDynamicTitle } from "@/utils/metadata";
import GalleryWithVariant from "@/components/GalleryWithVariant/GalleryWithVariant";
import PoojaThaliDropdown from "@/components/PoojaThaliDropdown/PoojaThaliDropdown";
import dynamic from "next/dynamic";
import ScrollToTop from "@/components/ScrollToTop/ScrollToTop";
import { commonProductsMapper } from "@/utils/commonProductsMapper";

const SeeMoreHamperSection = dynamic(
  () => import("@/components/Sections/SeeMoreHamperSection"),
  {
    loading: () => <div>Loading...</div>,
  }
);

const HeroTeaser = dynamic(() => import("@/components/Sections/HeroTeaser"), {
  loading: () => <div>Loading...</div>,
});

export async function generateMetadata({ params }: ParamDefine) {
  const handle = (await params)?.slug?.[1];
  return getDynamicTitle(handle);
}

interface ParamDefine {
  params: Promise<{
    slug: string[];
  }>;
}

const page = async ({ params }: ParamDefine) => {
  const { slug } = await params;
  const handle = decodeURI(slug?.[1]);

  const category = decodeURI(slug?.[0]);

  if (!category && !handle) notFound();

  let productTabsData,
    sectionData,
    productMetafields,
    AllAnnouncements,
    seeMoreHampers,
    siteCopy,
    gstTaxRate;

  try {
    const [productPageData, announcements, seeMore, siteCopyData] =
      await Promise.all([
        fetchPdpPageData(handle),
        headerAnnouncementBarMessages(),
        fetchPdpSeeMoreHampers(handle, 4),
        fetchSiteCopy(),
      ]);

    if (!productPageData) {
      notFound();
    }

    productTabsData = productPageData.productTabsData;
    sectionData = productPageData.sectionData;
    productMetafields = productPageData.productMetafields;
    AllAnnouncements = announcements;
    seeMoreHampers = seeMore;
    siteCopy = siteCopyData;
    gstTaxRate =
      productPageData?.sectionData?.data?.productByHandle?.gstTaxClass?.value;
  } catch (e) {
    console.error("PDP fetch error:", e);
    notFound();
  }

  const containsCategory =
    sectionData?.data?.productByHandle?.collections?.nodes?.some(
      (item: { handle: string }) => item?.handle == category
    );
  if (!containsCategory) notFound();

  const deliveryHeading = siteCopy["custom.deliver_heading"] || "";
  const pincodePlaceholder = siteCopy["custom.pincode_placeholder"] || "";
  const checkButton = siteCopy["custom.check_button"] || "";
  const checkingButton = siteCopy["custom.checking_button"] || "";
  const addNoteHeading = siteCopy["custom.add_note_heading"] || "";
  const selectCardHeading = siteCopy["custom.select_card_heading"] || "";
  const inclusiveText = siteCopy["custom.inclusive_text"] || "";
  const poojaThaliHeading = siteCopy["custom.pooja_thali_heading"] || "";
  const poojaThaliPlaceholder =
    siteCopy["custom.pooja_thali_placeholder"] || "";
  const SeeMoreHampersHeading =
    siteCopy["custom.see_more_hampers_heading"] || "";
  const SeeMoreHampersLabel = siteCopy["custom.see_more_hampers_label"] || "";
  const SeeMoreHampersURL = siteCopy["custom.see_more_hampers_link"] || "";

  const ANNOUNCEMENTS_DATA = AllAnnouncements
    ? mapAnnouncementsByPlacement(AllAnnouncements, "pdp")
    : [];

  const variants = Array.isArray(
    sectionData?.data?.productByHandle?.variants?.edges
  )
    ? sectionData.data.productByHandle.variants.edges
    : [];

  const availableForSale = variants.some((v: any) => v?.node?.availableForSale);

  let transformed, transformedPDPData;
  try {
    transformed = transformProductData(sectionData);
    transformedPDPData = PDPDropDownData(productMetafields);
  } catch (e) {
    console.error("Transform error:", e);
    notFound();
  }

  if (!transformed || !transformedPDPData) {
    notFound();
  }

  const {
    imageGallaryData = [],
    heading = "",
    readMoreTextData = {},
    quantityOption = [],
    fullDescription = {},
    descriptionHtml = "",
    shortDescription = "",
  } = transformed || {};

  const CARD_OPTIONS = transformedPDPData?.CARD_OPTIONS ?? [];

  const POOJA_THALI_OPTIONS = transformed?.POO_JATHALI_OPTIONS ?? [];

  const poojaThaliData = {
    options: POOJA_THALI_OPTIONS,
    heading: poojaThaliHeading,
    placeholder: poojaThaliPlaceholder,
  };

  const commonProductMetafields = productMetafields?.data?.productByHandle;

  const bannerMetaobject = commonProductMetafields?.banner_data?.reference;

  let transformedTeaserMetaobject = null;

  try {
    transformedTeaserMetaobject =
      bannerMetaobject && transformTeaserMetaobject(bannerMetaobject);
  } catch (e) {
    console.error("Teaser error:", e);
  }

  const rawProducts =
    seeMoreHampers?.data?.product?.collections?.nodes?.flatMap(
      (c) => c.products.nodes
    ) || [];
  const transformedSeeMoreHampers = commonProductsMapper(rawProducts, {
    excludeId: seeMoreHampers?.data?.product?.id,
  });

  const productsTabs = buildPdpNavSections(productTabsData);

  const descriptionTabId =
    productsTabs.find((t) => t.id.toLowerCase().includes("description"))?.id ||
    "";
  const itemsIncludedTabId =
    productsTabs.find(
      (t) =>
        t.id.toLowerCase().includes("item") ||
        t.id.toLowerCase().includes("include")
    )?.id || "";
  const detailTabId =
    productsTabs.find((t) => t.id.toLowerCase().includes("detail"))?.id || "";
  const bulkTabId =
    productsTabs.find((t) => t.id.toLowerCase().includes("bulk"))?.id || "";

  const deliveryTab = commonProductMetafields?.delivery_tab?.references?.nodes;

  const itemsIncludedId =
    commonProductMetafields?.items_included_tab?.references?.nodes;

  const tabsData = {
    detailsTabId: [commonProductMetafields?.detail_tab],
    itemsIncludedId,
    deliveryTab,
  };

  const productTabData = mapProductTabData(tabsData || {});

  const UpdatedProductTabData = {
    ...productTabData,
    description: fullDescription,
    descriptionHtml: descriptionHtml,
  };

  return (
    <div className="pb-5 md:pb-12 lg:pb-12">
      <ScrollToTop />
      <PDPSectionNavigation
        sections={productsTabs}
        className="w-full md:hidden"
      />

      <div className="pt-8 pb-4 md:px-14 md:pb-0 lg:hidden lg:pb-4 xl:px-28.5">
        <Breadcrumb />
      </div>

      <div className="max-width-container gap-17.5 lg:mt-12! lg:grid lg:grid-cols-2 lg:pb-12! xl:mt-24!">
        {/* LEFT SIDE */}
        <section className="pr-0!">
          <GalleryWithVariant
            heading={heading}
            defaultImages={imageGallaryData}
          />
        </section>

        {/* RIGHT SIDE */}
        <div className="md:flex md:flex-col md:gap-7.5 lg:flex lg:flex-col lg:gap-4.5">
          <div className="hidden px-2 lg:block">
            <Breadcrumb />
          </div>

          <section className="max-md:pb-5 md:px-0">
            <div className="flex flex-col gap-4 md:gap-4">
              <div className="flex justify-between">
                <Heading
                  className={`text-[26px]! text-[#330806] capitalize md:text-[36px]! lg:text-[36px]!`}
                  level={1}
                >
                  {heading?.toLowerCase()}
                </Heading>

                <div className="hidden gap-2 lg:flex">
                  <img
                    className="hidden h-12 w-12"
                    src="/Assets/wishlist.png"
                    alt="wishlist"
                  />
                  <div className="h-12 w-12">
                    <SharingIcon />
                  </div>
                </div>
              </div>
              <div className="border-b border-gray-200 pb-4">
                <PriceAndDiscount
                  variant="discounted"
                  badgeLabel="SALE"
                  badgeVariant="primary"
                  inclusiveText={inclusiveText}
                  gstTaxRate={gstTaxRate}
                />
              </div>
              {readMoreTextData?.text && (
                <div className="border-b border-gray-200">
                  <ReadMoreText
                    text={readMoreTextData?.text}
                    limit={100}
                    btnTitle="Read More"
                    parentClassName="py-0! md:py-0! pb-4! md:mb-4!"
                    textClassName="text-[#3A3A3A] capitalize text-[16px] lg:text-[18px] font-medium tracking-[8%]"
                  />
                </div>
              )}
              <DeliveryCheck
                label={deliveryHeading}
                QuantityCheck={quantityOption}
                placeholder={pincodePlaceholder}
                checkButton={checkButton}
                checkingButton={checkingButton}
                fileUrl={
                  commonProductMetafields?.serviceablePincodes?.reference
                    ?.url || ""
                }
              />
              <QuantitySelectorSection options={quantityOption} />
              <div className="hidden">
                <NoteCardSection
                  dropdownValue={CARD_OPTIONS}
                  addNoteHeading={addNoteHeading}
                  selectCardHeading={selectCardHeading}
                />
              </div>

              {poojaThaliData.options.length > 0 && (
                <PoojaThaliDropdown {...poojaThaliData} />
              )}
            </div>
            <StickyTracker quantityOption={quantityOption}>
              <ProductActionSection availableForSaleData={availableForSale} />
            </StickyTracker>
          </section>

          {/* <PackSelectorSticky /> */}

          {/* <div className="pt-5 md:hidden">
            {ANNOUNCEMENTS_DATA && (
              <div className="bg-bgPrimary">
                <div className="max-width-container">
                  <InfiniteScroller
                    announcementsData={ANNOUNCEMENTS_DATA}
                    fullWidth={true}
                  />
                </div>
              </div>
            )}
          </div> */}

          <section
            id={descriptionTabId.concat("1")}
            className="hidden pb-5 md:pb-0 lg:block"
          >
            <span
              id={itemsIncludedTabId.concat("1")}
              className="block hidden overflow-hidden lg:block"
            >
              <span
                id={detailTabId.concat("1")}
                className="block hidden overflow-hidden lg:block"
              >
                <ProductTabs product_tab_data={UpdatedProductTabData} />
              </span>
            </span>
          </section>
        </div>
      </div>

      <div className="block pt-5 md:hidden">
        {ANNOUNCEMENTS_DATA && (
          <div className="bg-bgPrimary">
            <div className="max-width-container">
              <InfiniteScroller
                announcementsData={ANNOUNCEMENTS_DATA}
                fullWidth={true}
              />
            </div>
          </div>
        )}
      </div>

      <section id={descriptionTabId} className="pb-5 md:pb-0">
        <span
          id={itemsIncludedTabId}
          className="block overflow-hidden lg:hidden"
        >
          <span id={detailTabId} className="block overflow-hidden">
            <ProductTabs product_tab_data={UpdatedProductTabData} />
          </span>
        </span>
      </section>

      <div className="max-md:hidden md:py-12">
        {ANNOUNCEMENTS_DATA && (
          <div className="bg-bgPrimary">
            <div className="max-width-container">
              <InfiniteScroller
                announcementsData={ANNOUNCEMENTS_DATA}
                fullWidth={true}
              />
            </div>
          </div>
        )}
      </div>

      {transformedSeeMoreHampers?.length > 0 && (
        <div className="bg-white">
          <div className="max-width-container">
            <SeeMoreHamperSection
              SeeMoreProducts={transformedSeeMoreHampers}
              SeeMoreHampersHeading={SeeMoreHampersHeading}
              SeeMoreHampersLabel={SeeMoreHampersLabel}
              SeeMoreHampersURL={SeeMoreHampersURL}
            />
          </div>
        </div>
      )}

      {transformedTeaserMetaobject && (
        <section id={bulkTabId}>
          <div className="py-5 md:py-12 lg:py-12">
            <HeroTeaser
              title={transformedTeaserMetaobject.title}
              description={transformedTeaserMetaobject.description}
              buttonTitle={transformedTeaserMetaobject.buttonText}
              mediaType={transformedTeaserMetaobject.type}
              image={transformedTeaserMetaobject?.desktopMedia?.image || ""}
              buttonLink={transformedTeaserMetaobject.buttonLink}
              video={transformedTeaserMetaobject.video}
              mobileImage={
                transformedTeaserMetaobject?.mobileMedia?.image ||
                transformedTeaserMetaobject?.desktopMedia?.image ||
                ""
              }
              mobileVideo={
                transformedTeaserMetaobject?.mobileMedia?.video ||
                transformedTeaserMetaobject.video ||
                ""
              }
              mobileMediaType={transformedTeaserMetaobject?.mobileMedia?.type}
              level={2}
              titleClass="text-[30px]! md:text-[48px]! lg:text-[48px]!"
              containerClass="md:mb-0 lg:mb-0"
              extraClasses="bg-[#FFF6EC] text-[#51000D]! md:text-[#1E1E1E]! md:font-normal font-medium"
            />
          </div>
        </section>
      )}
    </div>
  );
};

export default page;

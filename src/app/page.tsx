import Banner from "@/components/Slider/BannerTeaser";
import IconCard from "@/components/Card/IconCard";
import _get from "lodash/get";
import OurBestsellersSection from "@/components/Sections/OurBestsellersSection";
import InfiniteScroller from "@/components/AnnouncementBar/AnnouncementBar";
import { fetchProductCategories } from "@/services/getProductsCategory.service";
import { mapMetaobjectsToIconCards } from "@/utils/mapProductsCategoryToIconCard";
import HeroTeaser from "@/components/Sections/HeroTeaser";
import { fetchHomepageHero } from "@/services/homepageHero.service";
import { fetchGiftingTabs } from "@/services/giftingTabs.service";
import { fetchGiftingCards } from "@/services/fetchGiftingCards";
import { fetchNewAtHaldiramsSectionData } from "@/services/getNewAtHaldiramsSectionData.service";
import { headerAnnouncementBarMessages } from "@/services/headerAnnouncementBar.service";
import { mapAnnouncementsByPlacement } from "@/utils/mapAnnouncementsData";
import { searchBestSellingHampers } from "@/services/searchBestSellingHamper.service";
import { commonProductsMapper } from "@/utils/commonProductsMapper";
import { ourBestSellers } from "@/services/bestSellers.service";
import { homepageTeaser } from "@/services/homepageteaser.servce";
import { bulkorderteaser } from "@/services/bulkorderteaser.service";
import dynamic from "next/dynamic";
import { fetchSiteCopy } from "@/services/siteCopy.service";
import { getCopy } from "@/utils/common.utils";
import ScrollToTop from "@/components/ScrollToTop/ScrollToTop";
import { getBlogListing } from "@/services/blogcard.service";
import HaldiramsJournalSection from "@/components/Sections/HaldiramsJournalSection";
import { fetcHomePageStoryBanner } from "@/services/teaserBannner.service";
import { teaserBannerWrapper } from "@/utils/teaserBannerWrapper";

const ReadyMadeHampersSection = dynamic(
  () => import("@/components/Sections/ReadyMadeHampersSection"),
  {
    loading: () => (
      <div className="mt-10 text-sm text-gray-500">Loading...</div>
    ),
  }
);

const BestsellingHampersSection = dynamic(
  () => import("@/components/Sections/BestsellingHampersSection"),
  {
    loading: () => (
      <div className="mt-10 text-sm text-gray-500">Loading...</div>
    ),
  }
);

const GiftWithHaldiramsSection = dynamic(
  () => import("@/components/Sections/GiftWithHaldiramsSection"),
  {
    loading: () => (
      <div className="mt-10 text-sm text-gray-500">Loading...</div>
    ),
  }
);

const NewAtHaldiramsSection = dynamic(
  () => import("@/components/Sections/NewAtHaldiramsSection"),
  {
    loading: () => <div>Loading....</div>,
  }
);

const WhyGiftWithHaldiramsSection = dynamic(
  () => import("@/components/Sections/WhyGiftWithHaldiramsSection"),
  {
    loading: () => <div>Loading....</div>,
  }
);

export async function generateMetadata() {
  return {
    title: "Home Page | Haldirams",
  };
}

export default async function Home() {
  const [
    ProductCategoriesResponse,
    hero,
    teaserData,
    NewAtHaldiramsData,
    BestSellingHampersAPIData,
    BestSellersData,
    giftingTabs,
    giftingCards,
    readyMadeCategories,
    AllAnnouncements,
    siteCopy,
    storiesResponse,
    recipesResponse,
    bannerTeaser,
  ] = await Promise.all([
    fetchProductCategories("home"),
    fetchHomepageHero(),
    bulkorderteaser(),
    fetchNewAtHaldiramsSectionData(),
    searchBestSellingHampers(),
    ourBestSellers(),
    fetchGiftingTabs(),
    fetchGiftingCards(),
    fetchProductCategories("readyMade"),
    headerAnnouncementBarMessages(),
    fetchSiteCopy(),
    getBlogListing("stories"),
    getBlogListing("our-recipes"),
    fetcHomePageStoryBanner(),
  ]);

  const mapBlogData = (articles: any[]) =>
    articles.map((item: any) => ({
      title: item.title,
      description: item.excerpt,
      date: item.publishedAt,
      image: item.image?.url,
      altText: item.image?.altText,
      tags: item.tags,
      blog: item.blog?.handle,
      handle: item.handle,
      category:
        item.tags?.length > 0
          ? item.tags
          : item?.sortCategory?.reference?.name?.value
            ? [item?.sortCategory?.reference?.name?.value]
            : [],
      videoUrl: item.videoUrl?.value,
      isTrending: item.isTrending?.value === "true",
    }));

  const blogTabsData = [
    {
      label: storiesResponse?.blog?.title,
      value: "stories",
      data: mapBlogData(storiesResponse?.blog?.articles?.nodes || []),
    },
    {
      label: recipesResponse?.blog?.title,
      value: "our-recipes",
      data: mapBlogData(recipesResponse?.blog?.articles?.nodes || []),
    },
  ];
  const categories = mapMetaobjectsToIconCards(ProductCategoriesResponse);
  const productsList = commonProductsMapper(
    BestSellingHampersAPIData?.collection?.products?.nodes
  );

  const OurBestsellersProducts = commonProductsMapper(
    BestSellersData?.collection?.products?.nodes
  );
  const readyMadeMappedCategories =
    mapMetaobjectsToIconCards(readyMadeCategories);
  const ANNOUNCEMENTS_DATA = mapAnnouncementsByPlacement(
    AllAnnouncements,
    "homepage"
  );

  const bannerTeaserWrapper = teaserBannerWrapper(bannerTeaser);

  return (
    <>
      <ScrollToTop />
      {categories.length > 0 && (
        <div className="bg-[#FFF6EC]">
          <div className="max-width-container no-scrollbar flex gap-6 overflow-x-auto py-5 pr-4! pl-4! md:gap-16 lg:justify-center">
            {categories.map((cat) => (
              <IconCard
                key={cat.id}
                data={cat}
                size="medium"
                extraImageContainerClass="mb-0! md:mb-0 lg:mb-0"
                extraClass=" gap-[9.03px] md:gap-2! lg:gap-2!"
                extraTitleClass="md:w-min lg:font-medium font-normal"
              />
            ))}
          </div>
        </div>
      )}

      {/* <Banner /> */}
      {hero && (
        <HeroTeaser
          title={hero[0].title}
          buttonTitle={hero[0].buttonText}
          image={hero[0]?.desktopMedia?.image}
          mobileImage={hero[0]?.mobileMedia?.image}
          video={hero[0]?.desktopMedia?.video}
          mobileVideo={hero[0]?.mobileMedia?.video}
          buttonLink={hero[0].buttonLink}
          mediaType={hero[0].type}
          data={hero}
        />
      )}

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

      <div className="mb-18"></div>

      {readyMadeMappedCategories.length > 0 && (
        <div className="max-width-container px-0!">
          <ReadyMadeHampersSection
            title={getCopy(siteCopy, "homepage.ready_made_hampers_label")}
            subHeading={getCopy(
              siteCopy,
              "custom.discover_our_range_of_handpicked_haldiram_s_hampers"
            )}
            categories={readyMadeMappedCategories}
            SeeAllHamperHeading={getCopy(
              siteCopy,
              "custom.home_page_see_all_hampers"
            )}
            SeeAllHamperURL={getCopy(
              siteCopy,
              "custom.home_page_see_all_hampers_link"
            )}
          />
        </div>
      )}

      <div className="max-width-container max-lg:px-0!">
        <BestsellingHampersSection
          BestSellingHampersAPIData={BestSellingHampersAPIData}
          productsList={productsList}
          OurBestsellingHeading={getCopy(
            siteCopy,
            "custom.bestselling_hampers_heading"
          )}
          bestSellingHampersLabel={getCopy(
            siteCopy,
            "custom.best_selling_hampers_label"
          )}
          OurBestsellingLink={getCopy(
            siteCopy,
            "custom.bestselling_hampers_link"
          )}
        />
      </div>

      {giftingTabs.length > 0 && (
        <div className="max-width-container">
          <GiftWithHaldiramsSection
            tabs={giftingTabs}
            giftingCards={giftingCards}
            heading={getCopy(siteCopy, "home.gift_with_haldiram")}
          />
        </div>
      )}

      {/* <Banner className="absolute inset-0" /> */}
      {teaserData && (
        <div className="mb-[72px]">
          <HeroTeaser
            title={teaserData[0].title}
            description={teaserData[0]?.description}
            buttonTitle={teaserData[0]?.buttonText}
            mediaType={teaserData[0]?.type}
            image={teaserData[0]?.desktopMedia?.image}
            buttonLink={teaserData[0]?.buttonLink}
            video={teaserData[0]?.video}
            mobileImage={
              teaserData[0]?.mobileMedia?.image ||
              teaserData[0]?.desktopMedia?.image
            }
            mobileVideo={
              teaserData[0]?.mobileMedia?.video || teaserData[0]?.video
            }
            mobileMediaType={teaserData[0]?.mobileMedia?.type}
            data={teaserData}
            level={2}
            titleClass="text-[30px]! md:text-[48px]! lg:text-[48px]!"
            containerClass="md:mb-0 lg:mb-0"
            extraClasses="bg-[#FFF6EC] text-[#51000D]! md:text-[#1E1E1E]! md:font-normal font-medium"
          />
        </div>
      )}

      {OurBestsellersProducts.length > 0 && (
        <div className="max-width-container">
          <OurBestsellersSection
            OurBestsellersProducts={OurBestsellersProducts}
            OurBestsellersHeading={getCopy(
              siteCopy,
              "custom.homepage_our_bestsellers_heading"
            )}
            SeeAllProductsLabel={getCopy(
              siteCopy,
              "home.see_all_products_label"
            )}
            SeeAllProductsURL={getCopy(siteCopy, "home.see_all_products_url")}
          />
        </div>
      )}

      {bannerTeaserWrapper && bannerTeaserWrapper.length > 0 && (
        <div className="mb-[72px]">
          <HeroTeaser
            title={bannerTeaserWrapper[0].title}
            description={bannerTeaserWrapper[0].description}
            buttonTitle={bannerTeaserWrapper[0].buttonText}
            buttonLink={bannerTeaserWrapper[0].buttonLink}
            // Desktop
            image={
              bannerTeaserWrapper[0].desktopMedia?.type === "MediaImage"
                ? bannerTeaserWrapper[0].desktopMedia.image
                : null
            }
            video={
              bannerTeaserWrapper[0].desktopMedia?.type === "video"
                ? bannerTeaserWrapper[0].desktopMedia.url
                : null
            }
            // Mobile
            mobileImage={
              bannerTeaserWrapper[0].mobileMedia?.type === "MediaImage"
                ? bannerTeaserWrapper[0].mobileMedia.image
                : null
            }
            mobileVideo={
              bannerTeaserWrapper[0].mobileMedia?.type === "video"
                ? bannerTeaserWrapper[0].mobileMedia.url
                : null
            }
            mediaType={bannerTeaserWrapper[0].desktopMedia?.type}
            mobileMediaType={bannerTeaserWrapper[0].mobileMedia?.type}
            data={bannerTeaserWrapper}
            contenWidth=" md:w-[35%]"
            level={2}
            titleClass="text-[30px]! md:text-[48px]! lg:text-[48px]!"
            containerClass="md:mb-0 lg:mb-0"
            extraClasses="bg-[#FFF6EC] text-[#51000D]! md:text-[#1E1E1E]! md:font-normal font-medium"
          />
        </div>
      )}

      {/* <Teaser
        data={{
          title: TEASER.title,
          description: TEASER.description,
          buttonText: TEASER.buttonText,
        }}
        image={TEASER.image}
        backgroundType={TEASER.backgroundType}
      /> */}

      {NewAtHaldiramsData?.data?.collection?.products?.nodes.length > 0 && (
        <div className="max-width-container px-0!">
          <NewAtHaldiramsSection
            data={NewAtHaldiramsData}
            NewAtHaldiramsHeading={getCopy(siteCopy, "home.new_at_haldirams")}
          />
        </div>
      )}

      {getCopy(siteCopy, "custom.home_page_gifting_feature_sub_cta_url") && (
        <div className="max-width-container">
          <WhyGiftWithHaldiramsSection
            heading={getCopy(
              siteCopy,
              "custom.home_page_gifting_feature_heading"
            )}
            subHeading={getCopy(
              siteCopy,
              "custom.home_page_gifting_feature_sub_heading"
            )}
            ctaText={getCopy(
              siteCopy,
              "custom.home_page_gifting_feature_sub_cta_text"
            )}
            ctaUrl={getCopy(
              siteCopy,
              "custom.home_page_gifting_feature_sub_cta_url"
            )}
          />
        </div>
      )}

      {blogTabsData.length > 0 && (
        <div className="max-width-container">
          <HaldiramsJournalSection
            apiData={blogTabsData[0].data}
            tabsData={blogTabsData}
            title={getCopy(siteCopy, "custom.journal_title")}
            storiesLabel={getCopy(siteCopy, "custom.stories_label")}
            recipesLabel={getCopy(siteCopy, "custom.our_recipes_label")}
            seeAllLabel={getCopy(siteCopy, "custom.see_all_label")}
            journalLink={getCopy(siteCopy, "custom.haldirams_journal_link")}
            readNowLabel={getCopy(siteCopy, "custom.read_now_label")}
            playVideoLabel={getCopy(siteCopy, "custom.play_video_label")}
            description={getCopy(siteCopy, "custom.journal_description")}
          />
        </div>
      )}
    </>
  );
}

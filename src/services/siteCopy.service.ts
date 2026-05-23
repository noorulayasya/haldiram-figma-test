import client from "@/query/client";
import { GET_SITE_COPY_QUERY } from "@/query/query";
import { SiteDictionary } from "@/types/types";

export const fetchSiteCopy = async (): Promise<SiteDictionary> => {
  try {
    const res = await client.query<any>({
      query: GET_SITE_COPY_QUERY,
      fetchPolicy: "cache-first",
    });

    const shop = res?.data?.shop;

    const data: SiteDictionary = {
      "homepage.ready_made_hampers_label": shop?.readyMadeHampers?.value ?? "",
      "custom.discover_our_range_of_handpicked_haldiram_s_hampers":
        shop?.discoverRange?.value ?? "",
      "custom.home_page_see_all_hampers": shop?.seeAllHampers?.value ?? "",
      "custom.home_page_see_all_hampers_link":
        shop?.seeAllHampersLink?.value ?? "",
      "home.gift_with_haldiram": shop?.giftWithHaldiram?.value ?? "",
      "custom.home_page_gifting_feature_heading":
        shop?.homePageGiftingFeatureHeading?.value ?? "",
      "custom.home_page_gifting_feature_sub_heading":
        shop?.homePageGiftingFeatureSubHeading?.value ?? "",
      "custom.home_page_gifting_feature_sub_cta_text":
        shop?.homePageGiftingFeatureCtaText?.value ?? "",
      "custom.home_page_gifting_feature_sub_cta_url":
        shop?.homePageGiftingFeatureCtaUrl?.value ?? "",
      "custom.homepage_our_bestsellers_heading":
        shop?.homepageOurBestsellersHeading?.value ?? "",
      "home.see_all_products_label": shop?.seeAllProductsLabel?.value ?? "",
      "home.see_all_products_url": shop?.seeAllProductsUrl?.value ?? "",
      "home.new_at_haldirams": shop?.newAtHaldirams?.value ?? "",
      "custom.bestselling_hampers_heading":
        shop?.bestsellingHampersHeading?.value ?? "",
      "custom.best_selling_hampers_label":
        shop?.bestSellingHampersLabel?.value ?? "",
      "custom.bestselling_hampers_link":
        shop?.bestsellingHampersLink?.value ?? "",
      "custom.see_more_hampers_heading":
        shop?.seeMoreHampersHeading?.value ?? "",
      "custom.see_more_hampers_label": shop?.seeMoreHampersLabel?.value ?? "",
      "custom.see_more_hampers_link": shop?.seeMoreHampersLink?.value ?? "",
      "custom.cart_heading": shop?.cartHeading?.value ?? "",
      "custom.cart_subtotal": shop?.cartSubtotal?.value ?? "",
      "custom.checkout_label": shop?.checkoutLabel?.value ?? "",
      "custom.tax_included_text": shop?.taxIncludedText?.value ?? "",
      "custom.top_picks_heading": shop?.topPicksHeading?.value ?? "",
      "custom.empty_cart_message": shop?.emptyCartMessage?.value ?? "",
      "custom.empty_category_message": shop?.emptyCategoryMessage?.value,
      "custom.deliver_heading": shop?.deliveryHeading?.value ?? "",
      "custom.pincode_placeholder": shop?.pincodePlaceholder?.value ?? "",
      "custom.check_button": shop?.checkButton?.value ?? "",
      "custom.checking_button": shop?.checkingButton?.value ?? "",
      "custom.add_note_heading": shop?.addNoteHeading?.value ?? "",
      "custom.select_card_heading": shop?.selectCardHeading?.value ?? "",
      "custom.corporate_name": shop?.corporateName?.value ?? "",
      "custom.office_label": shop?.officeLabel?.value ?? "",
      "custom.email_placeholder": shop?.emailPlaceholder?.value ?? "",
      "custom.inclusive_text": shop?.inclusiveText?.value ?? "",
      "custom.store_locator_success_message":
        shop?.storeLocatorSuccessMessage?.value ?? "",
      "custom.store_locator_error_message":
        shop?.storeLocatorErrorMessage?.value ?? "",
      "custom.store_radius": shop?.storeRadius?.value ?? "",
      "custom.pooja_thali_heading": shop?.poojaThaliHeading?.value ?? "",
      "custom.pooja_thali_placeholder":
        shop?.poojaThaliPlaceholder?.value ?? "",
      "custom.filter_label": shop?.filterLabel?.value ?? "",
      "custom.sort_by_label": shop?.sortByLabel?.value ?? "",
      "custom.price_descending_label": shop?.priceDescendingLabel?.value ?? "",
      "custom.price_ascending_label": shop?.priceAscendingLabel?.value ?? "",
      "custom.bestselling_sort_by_label": shop?.bestsellingSort?.value ?? "",
      "custom.new_arrival_label": shop?.newArrivalLabel?.value ?? "",
      "custom.account_disabled_error_message":
        shop?.accountDisabledErrorMessage?.value ?? "",
      "custom.account_invited": shop?.accountInvited?.value ?? "",
      "custom.account_enabled": shop?.accountEnabled?.value ?? "",
      "custom.temp_email_error_message":
        shop?.tempEmailErrorMessage?.value ?? "",
      "custom.inventory_update_message":
        shop?.inventoryUpdateMessage?.value ?? "",
      "custom.journal_title": shop?.journalTitle?.value ?? "",
      "custom.journal_description": shop?.journalDescription?.value ?? "",
      "custom.continue_reading_label": shop?.continueReadingTitle?.value ?? "",
    };

    return data;
  } catch (e) {
    console.error("SITE COPY ERROR", e);

    return {
      "custom.empty_category_message":
        "No Product available under this category..!",
    };
  }
};

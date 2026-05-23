import { Tab, Card } from "@/types/types";
export function mapHamperTabs(apiTabs: any[]) {
  return apiTabs.map((tab) => ({
    id: tab.id,
    label: tab.label?.value,
    imageUrl: tab.icon?.reference?.image?.url,
  }));
}

export function mapHamperCards(apiCards: any[]) {
  return apiCards.map((card) => ({
    id: card.id,
    title: card.title?.value,
    description: card.subTitle?.value,
    badgeText: card.badge?.value,
    image: card.image?.reference?.image?.url,
    hamperCategory: card.tab?.reference?.id,
    handle: card.collection?.reference?.handle,
  }));
}

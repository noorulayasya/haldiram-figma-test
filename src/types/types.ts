import { ReactNode } from "react";
import { SwiperOptions } from "swiper/types";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";

// TypeScript types
export type Newsletter = {
  title: string;
  subtitle: string;
  placeholder: string;
  buttonText: string;
};

export type CorporateOffice = {
  title: string;
  company: string;
  logo: string;
};

export type Section = {
  title: string;
  items: string[];
  url?: string[];
};

export type Highlight = {
  text: string;
  highlight?: boolean;
};

export type Announcement = {
  id: number;
  parts: Highlight[];
};

export type AnnouncementsData = {
  announcements: Announcement[];
  supportEmail?: string;
  contactUrl?: string;
  contact?: {
    [key: string]: string | { url: string; alt?: string };
  } | null;
};

export interface InfiniteScrollerProps {
  announcementsData: AnnouncementsData;
  animateConditionally?: boolean;
  fullWidth?: boolean;
}

export type SupportLinksProps = {
  email: string;
  contactUrl: string;
};

export type StarRatingProps = {
  stars: number;
  starColor?: string;
  starSize?: string;
  reviewText?: string;
  reviewHref?: string;
  reviewAriaLabel?: string;
  reviewColor?: string;
  reviewClassName?: string;
  className?: string;
};

export type RatingDistributionItem = {
  stars: 1 | 2 | 3 | 4 | 5;
  count: number;
};

export type RatingProgressProps = {
  filled?: boolean;
  totalReviews: number;
  ratings: RatingDistributionItem[];
};

export interface CustomerReview {
  id: number;
  name: string;
  verified: boolean;
  title: string;
  description: string;
  date: string;
  rating: number;
  images: string[];
}

export type BadgeVariant =
  | "primary"
  | "items"
  | "discount"
  | "category"
  | "custom";

export interface BadgeProps {
  label: string | undefined;
  variant?: BadgeVariant;
  className?: string;
}

export type PriceVariant = "starting" | "regular" | "discounted";

export interface PriceAndDiscountProps {
  variant: PriceVariant;
  badgeLabel?: string;
  badgeVariant?: BadgeVariant;
  inclusiveText?: string;
  gstTaxRate?: string;
}

export type ReadMoreTextDataType = {
  text: string;
  limit?: number;
  btnTitle?: string;
  readLessText?: string;
  textClassName?: string;
  buttonClassName?: string;
  className?: string;
  parentClassName?: string;
};

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "addToCart"
  | "buyNow"
  | "arrowLink"
  | "link";

export type VariantStyle = string;

export type ButtonBaseProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  active?: boolean;
  className?: string;
  disabled?: boolean;
  linkIcon?: ReactNode;
  onClick?: () => void;
  productId?: string;
  runAddToCartFlag?: boolean;
};

export type ButtonAsButton = ButtonBaseProps & {
  href?: never;
};

export type ButtonAsLink = ButtonBaseProps & {
  href: string;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export type Currency = "INR";

export interface Product {
  id: string;
  name: string;
  items?: number;
  discount: string;
  price: number;
  currency: string;
  tags: string[];
  badgeVariant?: string;
  image: string;
  variants: Variant[];

  category?: "Curated Hampers" | "Wedding Hampers" | "Corporate Hampers";
}

export interface Variant {
  id: string;
  title: string;
  pack: string;
  price: number;
  compareAtPrice: number;
  availableForSale: boolean;
  quantityAvailable: number;
}
export interface ProductCard1Props {
  card: ProductCard;
  priceRange?: [number, number];
  layout?: "vertical" | "horizontal";
  isFirst?: boolean;
  className?: string;
  contentClasses?: string;
  imageClasses?: string;
  availableForSale?: boolean;
  invertBadges?: boolean;
  smallBadges?: boolean;
  topPickSmallCard?: boolean;
  addToCartRadius?: string;
  shortDescription?: string;
  containerClass?: string;
  priceClassName?: string;
  buttonParentClass?: string;
  badgeClass?: string;
  imageCustomSize?: string;
  title?: string;
  classVariant?: string;
  ClassPadding?: string;
}

export interface AddToCartBtnProps {
  variant?: "default" | "primary" | "outlineBtn";
  customRadius?: string;
  buttonTitle?: string;
  productId: string;
  lineId?: string;
  initialAttributes?: [];
  extraClasses?: string;
  includeAddon?: boolean;
  disabled?: boolean;
  maxQuantity?: number;
  zeroPaddingInPlusMinusBtns?: boolean;
  extraClassPlusMinusBtns?: string;
}

export interface ProductDetail {
  label: string;
  value: string;
}

export interface IncludedItem {
  id: string;
  name: string;
  weight: string;
  imageUrl: string;
}

export interface DeliveryInfo {
  packaging: string;
  quickDelivery: string;
  pincode: string;
  availability: string;
}

export interface ProductTabData {
  details: ProductDetail[];
  itemsIncluded: IncludedItem[];
  delivery: DeliveryInfo;
}

export type TabType = "DETAILS" | "ITEMS INCLUDED" | "DELIVERY" | "DESCRIPTION";

export type BannerData = {
  title: string;
  description: string;
  buttonText: string;
};

export type BannerProps = {
  data: BannerData;
  image: string;
  className?: string;
  parentClassName?: string;
};

export type ImageCardProps = {
  src: string;
  alt: string;
  className?: string;
  backgroundType?: string;
};

export interface QuantityOption {
  label: string;
  value: number;
  available: boolean;
  quantity: number;
  variantId: string;
  images?: {
    type: "image" | "video";
    url: string;
  }[];
}

export interface QuantitySelectorProps {
  options: QuantityOption[];
  value?: number; // controlled
  defaultValue?: number; // uncontrolled
  onChange?: (option: QuantityOption) => void;
  className?: string;
}
export type DropdownOption = {
  label: string;
  value: string;
};

export type Option = {
  label: string;
  value: string;
};

export type SelectDropdownProps = {
  options: Option[];
  value: Option | null;
  onChange: (option: Option) => void;
  placeholder?: string;
  className?: string;
};
export type RangeValue = [number, number];

export type FilterState = {
  price: RangeValue;
  items?: RangeValue;
  occasions: string[];
  speciality: string[];
};

export type SortValue = "" | "PRICE_ASC" | "PRICE_DESC" | "BEST" | "NEW";

export type MenuItemType =
  | "COLLECTIONS"
  | "COLLECTION"
  | "FRONTPAGE"
  | "PAGE"
  | "LINK";

export interface MenuItem {
  title: string;
  url: string;
  resourceId: string | null;
  type: MenuItemType;
  image?: string;
  items?: MenuItem[];
  __typename?: "MenuItem";
}

export interface StartAGift {
  title: string;
  items: MenuItem[];
}

export interface Menu {
  items: MenuItem[];
}

export interface HeaderMenuResponse {
  menu: Menu;
  bottomLinks: Menu;
  startAGift: StartAGift;
}

export type MenuLinkType = "link";

export interface MenuLink {
  title: string;
  type: MenuLinkType;
  href: string;
}

export interface MenuSocial {
  icon: string;
  href: string;
  alt: string;
}

export interface MenuData {
  links: MenuLink[];
  socials: MenuSocial[];
}
export interface CollectionImageNode {
  id: string;
  image: {
    url: string;
  } | null;
}

export interface CollectionImageQueryResponse {
  nodes: CollectionImageNode[];
}

export interface PDPNavProps {
  sections: PDPSection[];
  className?: string;
  disabled?: boolean;
}

export interface PDPSection {
  id: string;
  label: string;
  visible: boolean;
  disabled?: boolean;
}
export interface FooterMenuItem {
  title: string;
  url: string;
  items?: FooterMenuItem[]; // children
  __typename?: "MenuItem";
}

export type FooterMenu = FooterMenuItem[];

export type FooterMenuAPI = {
  menu?: {
    items?: {
      title: string;
      items?: {
        title: string;
        url: string;
      }[];
    }[];
  };
  metaobjects?: {
    nodes?: MetaobjectNode[];
  };
};

export type BrandLogo = {
  url: string;
  altText: string | null;
  width?: number;
  height?: number;
};

export type FooterSiteCopyData = {
  corporateName: string;
  officeLabel: string;
  emailPlaceholder: string;
};

export type FooterProps = {
  footerSiteCopyData: FooterSiteCopyData;
  menu: FooterMenuAPI;
  footerDescription: string;
  footerShowHide: boolean;
  newsletterdata: EmailMetaobjectNode | null;
  brandLogo?: BrandLogo | null;
  socialIcons: Array<{ id: string; url?: string }>;
};

export type MetaobjectField = {
  key: string;
  value: string | null;
  reference?: {
    image?: {
      url: string;
    };
  } | null;
};

export type MetaobjectNode = {
  fields: MetaobjectField[];
};

export type NormalizedMetaobject = Record<string, string | null | undefined>;

export type SortOption = {
  label: string;
  value: Exclude<SortValue, "">;
};

export type EmailMetaobjectsResponse = {
  metaobjects: {
    nodes: EmailMetaobjectNode[];
  };
};

export type EmailMetaobjectNode = {
  title: {
    value: string;
  };
  description: {
    value: string;
  };
  logo: {
    reference: {
      image: {
        url: string;
        altText: string | null;
        width: number;
        height: number;
      };
    };
  };
};

export interface FeatureCardData {
  id?: string;
  image: string;
  title: string;
  subTitle: string;
  badge?: string;
  link?: string;
}

export type IconCardSize = "small" | "medium" | "large";

export interface IconCardData {
  id: string;
  label: string;
  imageUrl: string;
  link?: string;
  sectionId?: string;
}

export interface IconCardProps {
  data: {
    label: string;
    imageUrl: string;
    link?: string;
    sectionId?: string;
  };
  size?: "small" | "medium" | "large";
  customSize?: string;
  extraImageContainerClass?: string;
  hasOutline?: boolean;
  outlineColor?: string;
  borderWidth?: "1" | "2" | "4";
  isActive?: boolean;
  showUnderline?: boolean;
  extraClass?: string;
  extraTitleClass?: string;
  onClick?: () => void;
  disableNavigation?: boolean;
}

export interface BannerTeaserButton {
  label: string;
  link: string;
}

export interface BannerTeaserData {
  backgroundImage: string;
  text: string;
  button: BannerTeaserButton;
  lowerText: string;
}

export interface TabsProps {
  items: {
    id: string;
    trigger: React.ReactNode;
    content: React.ReactNode;
  }[];
  initialActiveId?: string;
  containerClassName?: string;
  contentClassName?: string;
}

export interface GiftingType {
  id: string;
  label: string;
  category: "OCCASION" | "RELATIONSHIP" | "REGIONAL DELIGHT";
  link: string;
}

export interface GiftingOccasion {
  id: string;
  image: string;
  badgeText?: string;
  title: string;
  description: string;
  category: "OCCASION" | "RELATIONSHIP" | "REGIONAL DELIGHT";
  link: string;
  hamperCategory?: string;
}

export interface GiftWithHaldiramsSectionProps {
  showHeading?: boolean;
}

export interface BlogDetailCardData {
  blog: any;
  handle: any;
  blogHandle: any;
  id: string;
  image: string;
  date: string;
  title: string;
  description: string;
  link: string;
}

export type ScrollMode = "snap" | "free";

export interface SwiperWrapperProps {
  items: any[];
  renderItem: (item: any, idx: Number) => React.ReactNode;
  slidesPerView?: number | "auto";
  spaceBetween?: number;
  prevEl?: HTMLElement | null;
  nextEl?: HTMLElement | null;
  swiperClass?: string;
  wrapperClass?: string;
  swiperSlideClasses?: string;
  breakpoints?: SwiperOptions["breakpoints"];
  slidesOffsetBefore?: number;
  slidesOffsetAfter?: number;
  scrollMode?: ScrollMode;
  shortDescription?: string;
  loop?: boolean;
  autoplay?:
    | boolean
    | {
        delay?: number;
        disableOnInteraction?: boolean;
      };
  onSwiper?: (swiper: SwiperType) => void;
  speed: number;
}

export interface cartItems {
  cartItems: {
    cart: {
      id: string;
      totalQuantity: number;
      checkoutUrl: string;
      cost: {
        totalAmount: Money;
        subtotalAmount: Money;
        totalTaxAmount: Money | null;
      };
      lines: {
        edges: CartLineEdge[];
      };
    };
  };
}

export interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface CartItemsAPI {
  cart: {
    id: string;
    totalQuantity: number;
    checkoutUrl: string;
    cost: {
      totalAmount: Money;
      subtotalAmount: Money;
      totalTaxAmount: Money | null;
    };
    lines: {
      edges: CartLineEdge[];
    };
  } | null;
}

export interface Money {
  amount: string;
  currencyCode: string;
}

export interface CartLineEdge {
  node: CartLine;
}

export interface CartLine {
  id: string;
  quantity: number;
  merchandise: ProductVariant;
}

export interface ProductVariant {
  id: string;
  title: string;
  product: {
    id: string;
    title: string;
  };
}

export interface HeaderProps {
  data?: HeaderMenuResponse | null;
  cartItems: any;
}

export interface CartAttribute {
  key: string;
  value: string;
}

export interface AddToCartLineInput {
  merchandiseId: string;
  quantity: number;
  attributes?: CartAttribute[];
}

export interface AddToCartVariables {
  cartId: string;
  lines: AddToCartLineInput[];
}

export interface CartSummary {
  id: string;
  totalQuantity: number;
  checkoutUrl: string;
  cost: CartCost;
}

export interface CartLinesAddResponse {
  cartLinesAdd: {
    cart: Cart;
    userErrors: {
      field?: string[];
      message: string;
    }[];
  };
}

export interface Product {
  id: string;
  title: string;
  handle: string;
  featuredImage: {
    url: string;
  };
  priceRange: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
  rating?: {
    value: string;
  } | null;
  ratingCount?: {
    value: string;
  } | null;
}
export interface ProductCardProps {
  product: Product;
  bestsellingHandle: string | null;
}

export interface SocialImage {
  url: string;
  altText: string | null;
  width: number;
  height: number;
}

export interface SocialReference {
  image: SocialImage;
}

export interface SocialMetaField {
  value: string;
  reference: SocialReference;
}

export interface MobileHeaderProps {
  data: HeaderMenuResponse | null;
}
export interface SocialMetaObject {
  facebookIcon?: any;
  facebookUrl?: any;
  instagramIcon?: any;
  instagramUrl?: any;
  youtubeIcon?: any;
  youtubeUrl?: any;
}
export interface ShopifyImage {
  url: string;
  altText?: string | null;
}

export interface ShopifyReference {
  image?: ShopifyImage;
}

export interface ShopifyMetaobjectField {
  value?: string;
  reference?: ShopifyReference;
}

export interface ShopifyMetaobject {
  [key: string]: ShopifyMetaobjectField | string | undefined;
  __typename?: string;
}

export interface ShopifyMetaobjectResponse {
  metaobjects: {
    nodes: ShopifyMetaobject[];
  };
}

export interface CartLineInput {
  merchandiseId: string;
  quantity: number;
}

export interface HandleCartActionParams {
  cartId?: string | null;
  variantId: string;
  quantity: number;
  existsInCart: boolean;
  cartLineId?: string;
  debounceUpdate?: boolean;
}

export interface CartMoney {
  amount: string;
  currencyCode: string;
}

export interface CartImage {
  url: string;
  altText: string | null;
}

export interface Cart {
  id: string;
  totalQuantity: number;
  checkoutUrl: string;
  cost: {
    totalAmount: CartMoney;
    subtotalAmount: CartMoney;
    totalTaxAmount: CartMoney | null;
  };
  lines: {
    edges: {
      node: {
        id: string;
        quantity: number;
        cost: {
          totalAmount: CartMoney;
        };
        merchandise: {
          id: string;
          title: string;
          availableForSale: boolean;
          quantityAvailable: number;
          price: CartMoney;
          image: CartImage;
          product: {
            id: string;
            title: string;
          };
        };
      };
    }[];
  };
}

export interface CartCreateResponse {
  cartCreate: {
    cart: Cart | null;
    userErrors: { message: string }[];
  };
}

export interface CartLineAddInput {
  merchandiseId: string;
  quantity: number;
}

export interface UpdateCartLinesResponse {
  cartLinesUpdate: {
    cart: {
      id: string;
      totalQuantity: number;
      checkoutUrl: string;
      cost: {
        totalAmount: {
          amount: string;
          currencyCode: string;
        };
        subtotalAmount: {
          amount: string;
          currencyCode: string;
        };
        totalTaxAmount: {
          amount: string;
          currencyCode: string;
        };
      };
    };
    userErrors: {
      field: string[];
      message: string;
    }[];
  };
}

export interface UseAddToCartReturn {
  addToCart: (variantId: string, quantity?: number) => Promise<void>;
}

export interface CartLineState {
  cartLineId: string;
  variantId: string;
  quantity: number;
}

// Common type for cart api

export interface CartCost {
  totalAmount: CartMoney;
  subtotalAmount: CartMoney;
  totalTaxAmount: CartMoney | null;
}

export interface CartAPI {
  id: string;
  totalQuantity: number;
  checkoutUrl: string;
  cost: CartCost;
}

export interface CartUserError {
  field: string[];
  message: string;
}

export type CartMapper = {
  id: string;
  checkoutUrl: string;
  lines: {
    cartLineId: string;
    variantId: string;
    quantity: number;
  }[];
};

// Create Cart API params and response types

export interface CreateCartLineInput {
  merchandiseId: string;
  quantity: number;
  attributes?: { key: string; value: string }[];
}

export interface CreateCartParams {
  lines: CreateCartLineInput[];
}

export interface CreateCartApiResponse {
  cartCreate?: {
    cart: Cart | null;
    userErrors: CartUserError[];
  };
}

// Add to Cart API params and response types

export interface AddToCartParams {
  cartId: string;
  lines: CreateCartLineInput[];
}

export interface AddToCartApiResponse {
  cartLinesAdd?: {
    cart: Cart | null;
    userErrors: CartUserError[];
  };
}

// UPDATE QUANTITY API params and response types

export interface UpdateCartLineInput {
  id: string;
  quantity: number;
  attributes?: { key: string; value: string }[];
}

export interface UpdateQuantityParams {
  cartId: string;
  lines: UpdateCartLineInput[];
}

export interface UpdateQuantityApiResponse {
  cartLinesUpdate?: {
    cart: Cart;
    userErrors: CartUserError[];
  };
}

// remove Cart item API params and response types

export interface RemoveCartLinesParams {
  cartId: string;
  lineIds: string[];
}

export interface RemoveCartLinesApiResponse {
  cartLinesRemove?: {
    cart: Cart;
    userErrors: CartUserError[];
  };
}

// get Cart items API params and response types

export interface GetCartParams {
  cartId: string;
}

export interface GetCartApiResponse {
  cart: Cart | null;
}

// cart end

export type CartActionPayload = {
  type: "CREATE_AND_ADD" | "ADD" | "UPDATE" | "REMOVE";
  cartId?: string;
  variantId: string;
  quantity: number;
  cartLineId?: string;
  attributes?: { key: string; value: string }[];
};

export interface ProductVariant2 {
  id: string;
  title: string;
  pack: string;
  price: number;
  compareAtPrice?: number;
  availableForSale?: boolean;
  quantityAvailable?: number;
}

export interface ProductCard {
  id: string;
  name: string;
  handle: string;
  price: number;
  originalPrice?: number;
  currency: string;
  image: string;
  variants: ProductVariant2[];
  description?: string;
  shortDescription?: string;
  availableForSale?: boolean;
  quantityAvailable?: number;
  includedItems: IncludedItem[];
}

export interface ImageGalleryItem {
  type: "image";
  url: string;
}

export interface PriceAndDiscount {
  sellingPrice: number;
  mrp: number;
}

export interface ReadMoreText {
  text: string;
}

export interface QuantityOption {
  label: string;
  value: number;
  available: boolean;
}

export interface TransformedProductData {
  imageGallaryData: ImageGalleryItem[];
  heading: string;
  priceAndDiscount: PriceAndDiscount | null;
  readMoreTextData: ReadMoreText;
  quantityOption: QuantityOption[];
  fullDescription: ReadMoreText;
  shortDescription: string;
  descriptionHtml: string;
}

export interface MetafieldNode {
  order: {
    value: string;
  };
  tab_key: {
    value: string;
  };
  label: {
    value: string;
  };
}

export interface Payload {
  data?: {
    product?: {
      metafield?: {
        references?: {
          nodes?: MetafieldNode[];
        };
      };
    };
  };
}

export interface PdpNavSection {
  id: string;
  label: string;
  visible: boolean;
}
export interface ProductTabData {
  details: { label: string; value: string }[];
  itemsIncluded: {
    id: string;
    name: string;
    weight: string;
    imageUrl: string;
  }[];
  delivery: {
    packaging: string;
    quickDelivery: string;
    pincode: string;
    availability: string;
  };
}
export interface ShopifyVariant {
  id: string;
  title: string;
  selectedOptions: {
    name: string;
    value: string;
  }[];
  price: {
    amount: string;
  };
  compareAtPrice?: {
    amount: string;
  } | null;
}

export type InputProps = {
  classname?: string;
  label: string;
  type: string;
  name: string;
  register: UseFormRegisterReturn;
  error?: string;
  placeholder?: string;
};
export type PLPVariables = {
  handle: string;
  filters?: unknown[];
  first?: number;
  after?: string;
  sortKey?: string;
  reverse?: boolean;
};
export type DeliveryCheckProps = {
  fileUrl?: string;
  successMsg?: string;
  errorMsg?: string;
  label?: string;
  placeholder?: string;
  checkButton?: string;
  checkingButton?: string;
};

export type DeliveryStatus = "available" | "not_available" | "invalid" | null;

// header gift dropdown types
export interface GiftItem {
  id: number;
  label: string;
  url: string;
}

export type Tab = {
  id: string;
  label: string;
  order?: number;
};

export type Card = {
  id: string;
  title: string;
  subTitle: string;
  badge: string;
  imageUrl: string;
  tabId: string;
  collectionHandle?: string;
  order?: number;
};

export type Props = {
  showHeading?: boolean;
  tabs: Tab[];
  giftingCards: Card[];
  heading?: string;
};

export interface GiftingFeature {
  id: string;
  label: string;
  imageUrl: string;
  altText?: string;
  order: number;
}

// breadcrumb types

export type BreadcrumbItem = {
  label?: string;
  href?: string;
};

export type BreadcrumbProps = {
  items?: BreadcrumbItem[];
  linkColor?: string;
  activeColor?: string;
  separatorColor?: string;
  separator?: string;
};

export type PLPParams = {
  collection: string;
  category: string;
};

export type PDPParams = {
  slug: string[];
};

export interface Field {
  name: string;
  label: string;
  type: string;
  placeholder: string;
}

export interface Register {
  text: string;
  linkText: string;
  url: string;
}

export interface LoginData {
  title: string;
  description: string;
  fields: Field[];
  forgotPassword: string;
  buttonText: string;
  register: Register;
}

export interface CustomerCreateVariables {
  input: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  };
}

export interface Customer {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

export type ErrorPageData = {
  heading: string;
  description: string;
  ctaLabel: string;
  ctaUrl: string;
  icon: string;
};

export type CollectionByHandleResponse = {
  collection: {
    id: string;
    title: string;
    handle: string;
    image?: {
      url: string;
      altText?: string | null;
    } | null;
  } | null;
};
export interface TermsPageField {
  value: string;
}

export interface TermsPageResponse {
  metaobject: {
    id?: string;
    heading: TermsPageField;
    seo_title: TermsPageField;
    content: TermsPageField;
    seo_description: TermsPageField;
    noindex: TermsPageField;
  } | null;
}

export interface TermsPageVariables {
  handle: string;
}

export interface CitySelectProps {
  selectedCity: string;
  cities: any[];
  onChange: (city: string) => void;
  defaultText?: string;
  selectCityLabel?: string;
}

export interface LocationHeaderProps {
  totalLocations: number;
  onUseCurrentLocation: () => void;
  text?: string;
  locationsFoundText?: string;
  locationIconAlt?: {
    url: string;
    altText: string | null;
    __typename: string;
  };
}

export type OrderStatus =
  | "Pending"
  | "Processing"
  | "In Transit"
  | "Out for Delivery"
  | "Order Delivered"
  | "Canceled";

export interface TrackingHistory {
  date: string;
  location: string;
  activity: string;
}

export interface OrderDetails {
  orderId: string;
  date: string;
  status: OrderStatus;
  totalPrice: string;
  comment: string;
  trackingHistory: TrackingHistory[];
}

export type NotificationType = "success" | "error" | "warning" | "info";

export interface NotificationProps {
  message: string;
  type?: NotificationType;
  duration?: number; // in milliseconds
  onClose: () => void;
}

export interface Customer {
  id: string;
  email: string;
  state?: string;
}

export interface UserError {
  field?: string[];
  message: string;
}

export interface CustomerCreateResponse {
  customerCreate: {
    customer: Customer | null;
    userErrors: UserError[];
  };
}

export interface CustomerCreateVariables {
  input: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  };
}

export type RegisterCustomerResult =
  | { status: "SUCCESS"; customer: Customer }
  | { status: "VERIFICATION_REQUIRED"; message: string };

export type SiteDictionary = Record<string, string>;

export interface SiteCopy {
  [key: string]: any;
}

import {
  FooterDataType,
  RatingDistributionItem,
  RangeValue,
  BannerTeaserData,
  SortValue,
  BlogDetailCardData,
  OrderStatus,
  OrderDetails,
} from "@/types/types";
import Banner1 from "../../public/images/9b8ea7b09a4a934c79719b1d952a9b12468177ce.gif";
import Banner2 from "../../public/images/79696f8eef3be514fb1e39fd68b6eb81b439f36b.jpg";
import Banner3 from "../../public/images/e44c76f1065cc4c53f8b217aca5d8a07b23adfec.jpg";

const FOOTER_CONSTANT_DATA: FooterDataType = {
  newsletter: {
    title: "With Love, From Haldiram's",
    subtitle: "Subscribe To Our Newsletter For Haldiram’s Offers.",
    placeholder: "Enter Email Id",
    buttonText: "→",
  },

  corporateOffice: {
    title: "CORPORATE OFFICE",
    company: "Haldirams Snacks Pvt. Ltd",
    logo: "/Assets/Logo.png",
  },

  sections: [
    {
      title: "MENU",
      items: [
        "Ambient Sweets",
        "Tin Sweets",
        "Instant Mixes",
        "Namkeen",
        "Quick Meals",
        "Ready To Eat",
        "Tea Snacks",
        "Southern Delights",
      ],
    },
    {
      title: "SUPPORT",
      items: [
        "Contact Us",
        "FAQs",
        "Find Your Nearest Store",
        "Track your order",
      ],
    },
    {
      title: "CORPORATE",
      items: ["About us", "Careers"],
    },
    {
      title: "Sample",
      items: [
        "Shipping Policy",
        "Returns & Cancellation",
        "Privacy Policy",
        "Terms & Conditions",
      ],
    },
    {
      title: "Follow Tests",
      items: ["Facebook", "Instagram", "Twitter", "YouTube"],
      url: [
        "/Assets/facebook.png",
        "/Assets/instagram.png",
        "/Assets/twitter.png",
        "/Assets/youtube.png",
      ],
    },
  ],

  toggleDescription:
    "Haldiram’s is India’s most loved brand for sweets, snacks, and ready to eat meals, delivering authentic taste with unmatched quality since decades.",
};

const Rating_Progreessbar_Data: RatingDistributionItem[] = [
  { stars: 5, count: 5 },
  { stars: 4, count: 4 },
  { stars: 3, count: 3 },
  { stars: 2, count: 2 },
  { stars: 1, count: 1 },
];

const Customer_Reviews_Data = [
  {
    id: 1,
    name: "ANAGAD BEDI",
    verified: true,
    title: "ALL THE GUEST WERE SO HAPPY",
    description:
      "Every Item Felt Thoughtfully Chosen. The Packaging Was Elegant, And The Taste—Unmistakably Haldiram’s. It Made Gifting Effortless.",
    date: "Nov 09, 2025",
    rating: 3,
    images: [
      "/images/ReviewImage1.png",
      "/images/ReviewImage1.png",
      "/images/ReviewImage1.png",
      "/images/ReviewImage1.png",
      "/images/ReviewImage1.png",
      "/images/ReviewImage1.png",
    ],
  },
];

const BANNER_DATA: BannerTeaserData[] = [
  {
    backgroundImage: `${Banner1.src}`,
    text: "Curated to Delight, Designed to Impress.",
    button: {
      label: "Explore Hampers",
      link: "/hampers",
    },
    lowerText: "Avail Flat 5% Discount & Free Delivery on Orders Above ₹2000/-",
  },
  {
    backgroundImage: `${Banner2.src}`,
    text: "Bulk Gifting, Simplified for You",
    button: {
      label: "Explore Hampers",
      link: "/hampers",
    },
    lowerText: "Avail Flat 5% Discount & Free Delivery on Orders Above ₹2000/-",
  },
  {
    backgroundImage: `${Banner3.src}`,
    text: "Want to Order for All of them",
    button: {
      label: "Explore Hampers",
      link: "/hampers",
    },
    lowerText: "Avail Flat 5% Discount & Free Delivery on Orders Above ₹2000/-",
  },
];

export const SORT_OPTIONS: { label: string; value: SortValue }[] = [
  { label: "Best Selling", value: "BEST" },
  { label: "Newest", value: "NEW" },
  { label: "Price Low to High", value: "PRICE_ASC" },
  { label: "Price High to Low", value: "PRICE_DESC" },
];

const BLOG_STORIES: BlogDetailCardData[] = [
  {
    id: "b1",
    image: "/images/giftHamper1.png",
    date: "Dec 12, 2025",
    title: "Secret Ingredient From Your Snacking",
    description: "A Curated Collection Of The Most Loved Haldiram Sweets...",
    link: "/journal/secret-ingredient",
  },
  {
    id: "b2",
    image: "/images/giftHamper2.png",
    date: "Dec 12, 2025",
    title: "Secret Ingredient From Your Recipes",
    description: "Discover the authentic taste of tradition in every bite...",
    link: "/journal/recipes",
  },
  {
    id: "b2",
    image: "/images/giftHamper2.png",
    date: "Dec 12, 2025",
    title: "Secret Ingredient From Your Recipes",
    description: "Discover the authentic taste of tradition in every bite...",
    link: "/journal/recipes",
  },
  {
    id: "b2",
    image: "/images/giftHamper2.png",
    date: "Dec 12, 2025",
    title: "Secret Ingredient From Your Recipes",
    description: "Discover the authentic taste of tradition in every bite...",
    link: "/journal/recipes",
  },
  {
    id: "b2",
    image: "/images/giftHamper2.png",
    date: "Dec 12, 2025",
    title: "Secret Ingredient From Your Recipes",
    description: "Discover the authentic taste of tradition in every bite...",
    link: "/journal/recipes",
  },
  {
    id: "b1",
    image: "/images/giftHamper1.png",
    date: "Dec 12, 2025",

    title: "Secret Ingredient From Your Snacking",
    description: "A Curated Collection Of The Most Loved Haldiram Sweets...",
    link: "/journal/secret-ingredient",
  },
];

const JOURNAL_TABS = ["STORIES", "OUR RECIPES"];

const SOCIAL_CONFIG = [
  {
    iconKey: "facebookIcon",
    urlKey: "facebookUrl",
    label: "facebook",
  },
  {
    iconKey: "instagramIcon",
    urlKey: "instagramUrl",
    label: "instagram",
  },
  {
    iconKey: "twitterIcon",
    urlKey: "twitterUrl",
    label: "twitter",
  },
  {
    iconKey: "youtubeIcon",
    urlKey: "youtubeUrl",
    label: "youtube",
  },
] as const;

const Login_Data = [
  {
    title: "Login",
    description:
      "Questions, Feedback, Or Inquiries? We're Just A Message Away.",
    fields: [
      {
        name: "email",
        label: "Email",
        type: "email",
        placeholder: "Enter your email",
      },
      {
        name: "password",
        label: "Password",
        type: "password",
        placeholder: "Enter your password",
      },
    ],
    forgotPassword: "Forgot Password?",
    buttonText: "LOGIN",
    register: {
      text: "Don't Have An Account?",
      linkText: "Register Now",
      url: "/register",
    },
  },
];

const MAPDATA: MapNotice[] = [
  {
    id: 1,
    latitude: 21.151,
    longitude: 79.1478,
    title: "CORPORATE OFFICE",
    address: "145/146, Old Pardi Naka, Bhandara Road, Nagpur",
  },
  {
    id: 2,
    latitude: 28.5171868,
    longitude: 77.2948532,
    title: "REGISTERED OFFICE",
    address:
      "B1/H3 Mohan Cooperative Industrial Estate Main Mathura Road ,New Delhi-110044 Tel-01128898010/11; 011-45204100",
  },
];

export const STEPS: Exclude<OrderStatus, "Canceled">[] = [
  "Pending",
  "Processing",
  "In Transit",
  "Out for Delivery",
  "Order Delivered",
];

export const mockOrders: OrderDetails[] = [
  {
    orderId: "3039272",
    date: "Jul 2, 2021, 4:23:46 PM",
    status: "Canceled",
    totalPrice: "662.00",
    comment: "Payment Received",
    trackingHistory: [],
  },
  {
    orderId: "3039273",
    date: "Mar 17, 2026, 10:00 AM",
    status: "In Transit",
    totalPrice: "1,200.00",
    comment: "Package is at local hub",
    trackingHistory: [
      {
        date: "Mar 17, 08:00 AM",
        location: "Warehouse",
        activity: "Order Processed",
      },
      {
        date: "Mar 17, 10:00 AM",
        location: "Hub A",
        activity: "Arrived at Facility",
      },
    ],
  },
  {
    orderId: "3039274",
    date: "Mar 15, 2026, 02:30 PM",
    status: "Order Delivered",
    totalPrice: "450.00",
    comment: "Delivered to Front Door",
    trackingHistory: [
      { date: "Mar 16, 09:00 AM", location: "Home", activity: "Delivered" },
    ],
  },
];

export {
  FOOTER_CONSTANT_DATA,
  Rating_Progreessbar_Data,
  Customer_Reviews_Data,
  BANNER_DATA,
  BLOG_STORIES,
  JOURNAL_TABS,
  SOCIAL_CONFIG,
  Login_Data,
  MAPDATA,
};

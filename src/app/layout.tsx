import type { Metadata } from "next";
import "@/app/globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import localFont from "next/font/local";
import GlobalCartLoader from "@/components/GlobalCartLoader/GlobalCartLoader";
import { getNormalizedFooterData } from "@/utils/getNormalizedFooterData";
import { brandlogo } from "@/services/brandlogo.service";
import { fetchSiteCopy } from "@/services/siteCopy.service";
import { getCopy } from "@/utils/common.utils";
import { NotificationProvider } from "@/Context/NotificationContext";
import { MetaobjectNode, NormalizedMetaobject } from "@/types/types";
import _get from "lodash/get";

export const dynamic = "force-dynamic";

function normalizeMetaobjects(nodes: MetaobjectNode[]): NormalizedMetaobject[] {
  return nodes
    .map((node) =>
      node.fields.reduce<NormalizedMetaobject>((acc, field) => {
        acc[field.key] = field.reference?.image?.url ?? field.value;
        return acc;
      }, {})
    )
    .sort((a, b) => Number(a.order) - Number(b.order));
}

const rumelaz = localFont({
  src: [
    {
      path: "./fonts/RumelazGekinsa-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/RumelazGekinsa-Italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-rumelaz",
});

const NeueMontreal = localFont({
  src: [
    {
      path: "./fonts/NeueMontreal-Regular.otf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-NeueMontreal",
});

export async function generateMetadata(): Promise<Metadata> {
  try {
    //  backend/API call
    const favicon = await brandlogo();

    const faviconUrl = favicon.shop.brand.squareLogo.image.url || "";

    return {
      icons: {
        icon: faviconUrl,
      },
    };
  } catch (error) {
    return {
      icons: {
        icon: "/favicon.ico",
      },
    };
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [normalizedFooter, siteDictionary] = await Promise.all([
    getNormalizedFooterData(),
    fetchSiteCopy(),
  ]);

  const footerSiteCopyData = {
    corporateName: getCopy(siteDictionary, "custom.corporate_name"),
    officeLabel: getCopy(siteDictionary, "custom.office_label"),
    emailPlaceholder: getCopy(siteDictionary, "custom.email_placeholder"),
  };

  const parsedData = JSON.parse(normalizedFooter.footerDescription);

  const footerSocial = _get(
    normalizedFooter.menu,
    "metaobjects.nodes",
    [] as MetaobjectNode[]
  );
  const socialIcons = normalizeMetaobjects(footerSocial);

  return (
    <html lang="en">
      <body className={`${NeueMontreal.variable} ${rumelaz.variable}`}>
        <NotificationProvider>
          <Header socialIcons={socialIcons} />
          <main className="relative min-h-[60vh]">{children}</main>
          <Footer
            footerSiteCopyData={footerSiteCopyData}
            menu={normalizedFooter.menu}
            footerDescription={parsedData}
            footerShowHide={normalizedFooter.footerShowHide}
            newsletterdata={normalizedFooter.newsletterNode}
            socialIcons={socialIcons}
          />
          <GlobalCartLoader />
        </NotificationProvider>
      </body>
    </html>
  );
}

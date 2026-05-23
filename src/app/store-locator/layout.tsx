import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Store Locator | Haldirams",
};

export default function StoreLacatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Haldirams",
};

export default function ContactUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

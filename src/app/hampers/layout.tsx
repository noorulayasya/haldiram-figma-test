import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hampers | Haldirams",
};

export default function HampersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

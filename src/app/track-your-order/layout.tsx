import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Track Your Order | Haldirams",
};

export default function TrackYourOrderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

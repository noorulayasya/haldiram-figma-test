import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Activate Account | Haldirams",
};

export default function ActivateAccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

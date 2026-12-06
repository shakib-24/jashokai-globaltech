import type { Metadata } from "next";
import ApplyClient from "./_components/ApplyClient";

export const metadata: Metadata = {
  title: "Apply | JASHOKAI GlobalTech",
  description:
    "Choose your application path at JASHOKAI GlobalTech — Japanese language courses or SSW Job / Visa application.",
};

export default function ApplyPage() {
  return <ApplyClient />;
}

import type { Metadata } from "next";
import SSWApplicationClient from "./_components/SSWApplicationClient";

export const metadata: Metadata = {
  title: "SSW Job / Visa Application | JASHOKAI GlobalTech",
  description:
    "Create your applicant profile and prepare your Japanese resume for SSW opportunities with JASHOKAI GlobalTech.",
};

export default function SSWApplicationPage() {
  return <SSWApplicationClient />;
}

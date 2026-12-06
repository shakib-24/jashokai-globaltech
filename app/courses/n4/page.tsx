import type { Metadata } from "next";
import N4CourseClient from "./_components/N4CourseClient";

export const metadata: Metadata = {
  title: "JLPT N4 & NAT-TEST 4Q Elementary Japanese Course | JASHOKAI GlobalTech",
  description:
    "Learn what JLPT N4 and NAT-TEST 4Q actually are, how the exams are structured, what passing means, and what you'll learn in JASHOKAI GlobalTech's elementary Japanese N4 course.",
};

export default function N4CoursePage() {
  return <N4CourseClient />;
}

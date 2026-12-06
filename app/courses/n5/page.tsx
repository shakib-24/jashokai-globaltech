import type { Metadata } from "next";
import N5CourseClient from "./_components/N5CourseClient";

export const metadata: Metadata = {
  title: "JLPT N5 & NAT-TEST 5Q Beginner Japanese Course | JASHOKAI GlobalTech",
  description:
    "Learn what JLPT N5 and NAT-TEST 5Q actually are, how the exams are structured, what passing means, and what you'll learn in JASHOKAI GlobalTech's beginner Japanese N5 course.",
};

export default function N5CoursePage() {
  return <N5CourseClient />;
}

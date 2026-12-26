import type { Metadata } from "next";
import EmployerJobPortal from "@/components/EmployerJobPortal";

export const metadata: Metadata = {
  title: "Manage Vacancy",
  description:
    "Manage, update or close your employment opportunity on the BDI careers platform.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ManageJobPage() {
  return <EmployerJobPortal mode="manage" />;
}
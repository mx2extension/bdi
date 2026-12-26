import type { Metadata } from "next";
import EmployerJobPortal from "@/components/EmployerJobPortal";

export const metadata: Metadata = {
  title: "Post a Job",
  description:
    "Submit employment opportunities and connect your organisation with job seekers through the Bauchi State Development Initiative.",
};

export default function PostJobPage() {
  return <EmployerJobPortal mode="submit" />;
}
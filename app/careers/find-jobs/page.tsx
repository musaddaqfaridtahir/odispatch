import type { Metadata } from "next";
import CareersPage from "../page";

export const metadata: Metadata = {
  title: "Find Truck Driver Jobs — CDL & Non-CDL",
  description:
    "Find OTR, regional, and local CDL-A, flatbed, reefer, box truck, and hotshot driving jobs through odispatch.us.",
};

export default function FindJobsPage() {
  return <CareersPage />;
}

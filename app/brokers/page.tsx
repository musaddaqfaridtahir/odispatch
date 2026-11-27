import type { Metadata } from "next";
import BrokerDirectoryPage from "../broker/page";

export const metadata: Metadata = {
  title: "Brokers by State & Credit Check Guide",
  description:
    "Verify licensed FMCSA freight brokers, $75K BMC-84 surety bonds, and average days-to-pay across US states at odispatch.us.",
};

export default function BrokersByStatePage() {
  return <BrokerDirectoryPage />;
}

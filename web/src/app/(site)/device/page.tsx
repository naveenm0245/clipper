import type { Metadata } from "next";
import LegalHeader from "@/components/site/LegalHeader";
import SiteFooter from "@/components/site/SiteFooter";
import DeviceApprove from "./DeviceApprove";

export const metadata: Metadata = {
  title: "Connect the ReelGen app",
  alternates: { canonical: "/device/" },
  robots: "noindex",
};

export default function DevicePage() {
  return (
    <>
      <LegalHeader />
      <main className="k-acct">
        <div className="k-acct-wrap">
          <DeviceApprove />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

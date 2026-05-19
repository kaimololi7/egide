import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export const metadata: Metadata = {
  title: "Live demo · MSP Operations Center",
  description:
    "Egide-OS · interactive MSP dashboard demo. 23 synthetic tenants, 412 endpoints, real-time alerts. Read-only sandbox.",
  robots: { index: false, follow: true },
};

export default function DemoPage() {
  return <DashboardShell />;
}

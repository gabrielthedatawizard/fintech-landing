import type { Metadata } from "next";
import WorkspaceClient from "@/components/business/WorkspaceClient";

export const metadata: Metadata = {
  title: "Business dashboard — SokoX Business",
  description: "Manage SokoX inventory and review sales and orders for your business.",
};

export default function BusinessDashboardPage() {
  return <WorkspaceClient />;
}

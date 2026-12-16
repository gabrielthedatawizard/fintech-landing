import type { Metadata } from "next";
import CorbelWorkspaceClient from "@/components/business/CorbelWorkspaceClient";

export const metadata: Metadata = {
  title: "Business dashboard — SokoX Business",
  description: "Manage SokoX inventory and review sales and orders for your business.",
};

export default function BusinessDashboardPage() {
  return <CorbelWorkspaceClient />;
}

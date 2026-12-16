import type { Metadata } from "next";
import CorbelDashboard from "@/components/ui/corbel-sales-dashboard";

export const metadata: Metadata = {
  title: "Inventory dashboard — SokoX Business",
  description: "Explore the SokoX Business sample inventory dashboard for products, orders, and stock levels.",
};

export default function DashboardPage() {
  return (
    <main className="min-h-screen w-full">
      <CorbelDashboard storeName="Nasaq Housewares" ownerName="Mara Reyes" palette="mono" initialView="products" />
    </main>
  );
}

import type { Metadata } from "next";
import CorbelDashboard from "@/components/ui/corbel-sales-dashboard";

export const metadata: Metadata = {
  title: "Dashboard demo — SokoX Business",
  description: "Explore the SokoX Business dashboard demo with clearly labeled sample data.",
};

export default function DashboardDemoPage() {
  return (
    <main className="min-h-screen w-full">
      <CorbelDashboard storeName="Nasaq Housewares" ownerName="Mara Reyes" palette="mono" initialView="products" />
    </main>
  );
}

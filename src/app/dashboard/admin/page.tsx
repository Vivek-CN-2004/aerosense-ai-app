import { OverviewCards } from "./components/overview-cards";
import { CityDataTable } from "./components/city-data-table";
import { BroadcastForm } from "./components/broadcast-form";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
        <div className="mb-6">
            <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
            <p className="text-muted-foreground">Welcome, Admin! Here&apos;s an overview of the current air quality situation.</p>
        </div>
        
        <OverviewCards />

        <div className="grid gap-6 md:grid-cols-2">
            <CityDataTable />
            <BroadcastForm />
        </div>
    </div>
  );
}

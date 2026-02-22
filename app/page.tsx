import { DashboardLayout } from "@/components/dashboard/layout";
import { DashboardStats } from "@/components/dashboard/stats";
import { DashboardCharts } from "@/components/dashboard/charts";
import { RecentCustomers } from "@/components/dashboard/recent-customers";
import { AIInsights } from "@/components/dashboard/ai-insights";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">仪表盘</h1>
          <p className="text-gray-600 mt-1">欢迎回来，查看今日业务概况</p>
        </div>

        <DashboardStats />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <DashboardCharts />
          </div>
          <div>
            <AIInsights />
          </div>
        </div>

        <RecentCustomers />
      </div>
    </DashboardLayout>
  );
}

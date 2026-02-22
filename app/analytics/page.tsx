import { DashboardLayout } from "@/components/dashboard/layout";
import { AnalyticsOverview } from "@/components/analytics/analytics-overview";
import { SalesChart } from "@/components/analytics/sales-chart";
import { SourceAnalysis } from "@/components/analytics/source-analysis";
import { ConversionFunnel } from "@/components/analytics/conversion-funnel";

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">数据分析</h1>
          <p className="text-gray-600 mt-1">深入分析业务数据，优化销售策略</p>
        </div>

        <AnalyticsOverview />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SalesChart />
          <SourceAnalysis />
        </div>

        <ConversionFunnel />
      </div>
    </DashboardLayout>
  );
}

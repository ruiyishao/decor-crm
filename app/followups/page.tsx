import { DashboardLayout } from "@/components/dashboard/layout";
import { FollowUpList } from "@/components/followups/followup-list";
import { FollowUpStats } from "@/components/followups/followup-stats";

export default function FollowUpsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">跟进记录</h1>
          <p className="text-gray-600 mt-1">管理客户跟进记录，AI智能摘要和情感分析</p>
        </div>

        <FollowUpStats />
        <FollowUpList />
      </div>
    </DashboardLayout>
  );
}

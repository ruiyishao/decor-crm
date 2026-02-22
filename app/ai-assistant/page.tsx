import { DashboardLayout } from "@/components/dashboard/layout";
import { AIChat } from "@/components/ai/ai-chat";
import { AIInsights } from "@/components/ai/ai-insights";
import { AICustomerAnalysis } from "@/components/ai/ai-customer-analysis";

export default function AIAssistantPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI助手</h1>
          <p className="text-gray-600 mt-1">智能客户分析、自动摘要和决策建议</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <AIChat />
          </div>
          <div className="space-y-6">
            <AIInsights />
            <AICustomerAnalysis />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

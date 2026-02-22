import { DashboardLayout } from "@/components/dashboard/layout";
import { ContractList } from "@/components/contracts/contract-list";
import { ContractStats } from "@/components/contracts/contract-stats";

export default function ContractsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">合同管理</h1>
          <p className="text-gray-600 mt-1">管理装修合同和付款计划</p>
        </div>

        <ContractStats />
        <ContractList />
      </div>
    </DashboardLayout>
  );
}

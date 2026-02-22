import { DashboardLayout } from "@/components/dashboard/layout";
import { CustomerList } from "@/components/customers/customer-list";
import { CustomerFilters } from "@/components/customers/customer-filters";

export default function CustomersPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">客户管理</h1>
          <p className="text-gray-600 mt-1">管理所有客户信息，进行标签分类和意向度分析</p>
        </div>

        <CustomerFilters />
        <CustomerList />
      </div>
    </DashboardLayout>
  );
}

"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, FileText, Calendar, DollarSign, Download } from "lucide-react";
import type { Contract } from "@/types";
import { ContractDialog } from "./contract-dialog";

const mockContracts: Contract[] = [
  {
    id: "1",
    projectId: "4",
    project: { name: "赵女士家装项目" } as any,
    customerId: "4",
    customer: { name: "赵女士", phone: "13655555555" } as any,
    contractNo: "HT-2024-0001",
    amount: 900000,
    signedAt: "2024-01-10",
    startDate: "2024-01-01",
    endDate: "2024-04-30",
    paymentTerms: [
      { id: "1", stage: "签约首付", percentage: 30, amount: 270000, status: "paid" },
      { id: "2", stage: "水电验收", percentage: 30, amount: 270000, status: "paid" },
      { id: "3", stage: "泥木验收", percentage: 30, amount: 270000, status: "pending" },
      { id: "4", stage: "竣工验收", percentage: 10, amount: 90000, status: "pending" },
    ],
    status: "active",
    createdAt: "2024-01-10T00:00:00Z",
    updatedAt: "2024-01-10T00:00:00Z",
  },
  {
    id: "2",
    projectId: "1",
    project: { name: "张先生新房装修" } as any,
    customerId: "1",
    customer: { name: "张先生", phone: "13888888888" } as any,
    contractNo: "HT-2024-0002",
    amount: 800000,
    signedAt: "2024-01-15",
    startDate: "2024-01-15",
    endDate: "2024-05-15",
    paymentTerms: [
      { id: "1", stage: "签约首付", percentage: 30, amount: 240000, status: "paid" },
      { id: "2", stage: "水电验收", percentage: 30, amount: 240000, status: "pending" },
      { id: "3", stage: "泥木验收", percentage: 30, amount: 240000, status: "pending" },
      { id: "4", stage: "竣工验收", percentage: 10, amount: 80000, status: "pending" },
    ],
    status: "active",
    createdAt: "2024-01-15T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z",
  },
  {
    id: "3",
    projectId: "3",
    project: { name: "王先生别墅装修" } as any,
    customerId: "3",
    customer: { name: "王先生", phone: "13799999999" } as any,
    contractNo: "HT-2024-0003",
    amount: 1200000,
    status: "draft",
    paymentTerms: [],
    createdAt: "2024-01-14T00:00:00Z",
    updatedAt: "2024-01-14T00:00:00Z",
  },
];

const statusMap: Record<string, { label: string; color: string }> = {
  draft: { label: "草稿", color: "bg-gray-100 text-gray-700" },
  sent: { label: "已发送", color: "bg-blue-100 text-blue-700" },
  signed: { label: "已签约", color: "bg-purple-100 text-purple-700" },
  active: { label: "生效中", color: "bg-green-100 text-green-700" },
  completed: { label: "已完成", color: "bg-gray-100 text-gray-700" },
  cancelled: { label: "已取消", color: "bg-red-100 text-red-700" },
};

export function ContractList() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const getPaymentProgress = (contract: Contract) => {
    if (!contract.paymentTerms.length) return 0;
    const paid = contract.paymentTerms.filter((t) => t.status === "paid").length;
    return (paid / contract.paymentTerms.length) * 100;
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>合同列表</CardTitle>
        <Button onClick={() => setIsDialogOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          新建合同
        </Button>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all" className="space-y-4">
          <TabsList>
            <TabsTrigger value="all">全部</TabsTrigger>
            <TabsTrigger value="active">生效中</TabsTrigger>
            <TabsTrigger value="draft">草稿</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              {mockContracts.map((contract) => (
                <div
                  key={contract.id}
                  className="p-4 rounded-lg border hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-lg bg-blue-50">
                        <FileText className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium text-gray-900">{contract.contractNo}</h4>
                          <Badge className={statusMap[contract.status].color}>
                            {statusMap[contract.status].label}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-500">{contract.project?.name}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-500 text-white text-xs">
                          {contract.customer?.name[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="text-sm">
                        <p className="font-medium">{contract.customer?.name}</p>
                        <p className="text-gray-500">{contract.customer?.phone}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-gray-400" />
                      <div className="text-sm">
                        <p className="text-gray-500">合同金额</p>
                        <p className="font-medium">¥{contract.amount / 10000}万</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-gray-400" />
                      <div className="text-sm">
                        <p className="text-gray-500">签约日期</p>
                        <p className="font-medium">{contract.signedAt || "待签约"}</p>
                      </div>
                    </div>
                  </div>

                  {contract.paymentTerms.length > 0 && (
                    <div className="mt-4 pt-4 border-t">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-gray-600">付款进度</span>
                        <span className="font-medium">
                          {contract.paymentTerms.filter((t) => t.status === "paid").length} /
                          {contract.paymentTerms.length} 期
                        </span>
                      </div>
                      <Progress value={getPaymentProgress(contract)} className="h-2" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="active">
            <div className="grid grid-cols-1 gap-4">
              {mockContracts
                .filter((c) => c.status === "active")
                .map((contract) => (
                  <div
                    key={contract.id}
                    className="p-4 rounded-lg border hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-3 rounded-lg bg-blue-50">
                          <FileText className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium text-gray-900">{contract.contractNo}</h4>
                            <Badge className={statusMap[contract.status].color}>
                              {statusMap[contract.status].label}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-500">{contract.project?.name}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </TabsContent>

          <TabsContent value="draft">
            <div className="grid grid-cols-1 gap-4">
              {mockContracts
                .filter((c) => c.status === "draft")
                .map((contract) => (
                  <div
                    key={contract.id}
                    className="p-4 rounded-lg border hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-3 rounded-lg bg-blue-50">
                          <FileText className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium text-gray-900">{contract.contractNo}</h4>
                            <Badge className={statusMap[contract.status].color}>
                              {statusMap[contract.status].label}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-500">{contract.project?.name}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>

      <ContractDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </Card>
  );
}

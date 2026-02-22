"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const customers = [
  {
    id: "3",
    name: "王先生",
    intentScore: 90,
    aiProfile: {
      summary: "高净值别墅客户，注重品质和环保材料",
      preferences: ["现代简约", "智能家居", "环保材料"],
      concerns: ["工期", "预算控制"],
      estimatedBudget: "120-150万",
    },
  },
  {
    id: "1",
    name: "张先生",
    intentScore: 85,
    aiProfile: {
      summary: "年轻夫妇首套装修，偏好现代风格",
      preferences: ["现代简约", "开放式厨房"],
      concerns: ["性价比", "施工质量"],
      estimatedBudget: "50-80万",
    },
  },
  {
    id: "2",
    name: "李女士",
    intentScore: 72,
    aiProfile: {
      summary: "二手房翻新，对设计有明确要求",
      preferences: ["北欧风格", "收纳设计"],
      concerns: ["老房改造难度", "预算"],
      estimatedBudget: "30-50万",
    },
  },
];

export function AICustomerAnalysis() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">AI 客户画像</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {customers.map((customer) => (
          <Link
            key={customer.id}
            href={`/customers/${customer.id}`}
            className="block p-3 rounded-lg border hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 mb-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-500 text-white">
                  {customer.name[0]}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">{customer.name}</span>
                  <span className="text-sm font-medium text-blue-600">{customer.intentScore}% 意向</span>
                </div>
                <Progress value={customer.intentScore} className="h-1.5 mt-1" />
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-2">{customer.aiProfile.summary}</p>

            <div className="flex flex-wrap gap-1">
              {customer.aiProfile.preferences.map((pref) => (
                <Badge key={pref} variant="outline" className="text-xs bg-blue-50">
                  {pref}
                </Badge>
              ))}
            </div>

            <div className="mt-2 text-xs text-gray-500">
              预估预算: <span className="text-gray-700 font-medium">{customer.aiProfile.estimatedBudget}</span>
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}

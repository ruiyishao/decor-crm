"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Users, DollarSign, Target } from "lucide-react";

const metrics = [
  {
    name: "本月销售额",
    value: "¥128万",
    change: "+23%",
    changeType: "positive" as const,
    icon: DollarSign,
  },
  {
    name: "新增客户",
    value: "18",
    change: "+5",
    changeType: "positive" as const,
    icon: Users,
  },
  {
    name: "转化率",
    value: "32%",
    change: "+4%",
    changeType: "positive" as const,
    icon: Target,
  },
  {
    name: "客单价",
    value: "¥71万",
    change: "+8%",
    changeType: "positive" as const,
    icon: TrendingUp,
  },
];

export function AnalyticsOverview() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => (
        <Card key={metric.name}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">{metric.name}</CardTitle>
            <metric.icon className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{metric.value}</div>
            <p className="text-xs text-gray-500 mt-1">
              <span
                className={
                  metric.changeType === "positive" ? "text-green-600" : "text-red-600"
                }
              >
                {metric.change}
              </span>
              {" "}较上月
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

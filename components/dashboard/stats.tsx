"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, UserPlus, Briefcase, FileText, TrendingUp, Phone } from "lucide-react";

const stats = [
  {
    name: "总客户数",
    value: "128",
    change: "+12",
    changeType: "positive" as const,
    icon: Users,
  },
  {
    name: "本月新客户",
    value: "18",
    change: "+5",
    changeType: "positive" as const,
    icon: UserPlus,
  },
  {
    name: "进行中项目",
    value: "24",
    change: "+3",
    changeType: "positive" as const,
    icon: Briefcase,
  },
  {
    name: "合同金额(月)",
    value: "¥128万",
    change: "+23%",
    changeType: "positive" as const,
    icon: FileText,
  },
  {
    name: "待跟进",
    value: "12",
    change: "-2",
    changeType: "positive" as const,
    icon: Phone,
  },
  {
    name: "转化率",
    value: "32%",
    change: "+4%",
    changeType: "positive" as const,
    icon: TrendingUp,
  },
];

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {stats.map((stat) => (
        <Card key={stat.name}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">{stat.name}</CardTitle>
            <stat.icon className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
            <p className="text-xs text-gray-500 mt-1">
              <span
                className={
                  stat.changeType === "positive" ? "text-green-600" : "text-red-600"
                }
              >
                {stat.change}
              </span>
              {" "}较上月
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

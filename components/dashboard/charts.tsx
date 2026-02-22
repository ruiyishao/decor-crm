"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const monthlyData = [
  { month: "1月", customers: 12, contracts: 8, amount: 45 },
  { month: "2月", customers: 15, contracts: 10, amount: 62 },
  { month: "3月", customers: 18, contracts: 12, amount: 78 },
  { month: "4月", customers: 22, contracts: 15, amount: 95 },
  { month: "5月", customers: 20, contracts: 14, amount: 88 },
  { month: "6月", customers: 25, contracts: 18, amount: 128 },
];

const sourceData = [
  { name: "线上推广", value: 45, color: "#3b82f6" },
  { name: "老客户推荐", value: 30, color: "#10b981" },
  { name: "线下活动", value: 15, color: "#f59e0b" },
  { name: "其他", value: 10, color: "#6b7280" },
];

const statusData = [
  { name: "新客户", value: 35, color: "#6366f1" },
  { name: "跟进中", value: 42, color: "#3b82f6" },
  { name: "有意向", value: 28, color: "#10b981" },
  { name: "洽谈中", value: 15, color: "#f59e0b" },
  { name: "已签约", value: 8, color: "#22c55e" },
];

export function DashboardCharts() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>数据趋势</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="trend" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="trend">月度趋势</TabsTrigger>
            <TabsTrigger value="source">客户来源</TabsTrigger>
            <TabsTrigger value="status">状态分布</TabsTrigger>
          </TabsList>

          <TabsContent value="trend" className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="customers" name="新客户" fill="#3b82f6" />
                <Bar dataKey="contracts" name="签约数" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </TabsContent>

          <TabsContent value="source" className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  dataKey="value"
                  label
                >
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {sourceData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-gray-600">{item.name} ({item.value})</span>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="status" className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {statusData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-gray-600">{item.name} ({item.value})</span>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

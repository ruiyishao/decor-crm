"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  { month: "1月", sales: 45, customers: 12, contracts: 8 },
  { month: "2月", sales: 62, customers: 15, contracts: 10 },
  { month: "3月", sales: 78, customers: 18, contracts: 12 },
  { month: "4月", sales: 95, customers: 22, contracts: 15 },
  { month: "5月", sales: 88, customers: 20, contracts: 14 },
  { month: "6月", sales: 128, customers: 25, contracts: 18 },
];

export function SalesChart() {
  return (
    <Card className="h-[400px]">
      <CardHeader>
        <CardTitle>销售趋势</CardTitle>
      </CardHeader>
      <CardContent className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="sales"
              name="销售额(万)"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: "#3b82f6" }}
            />
            <Line
              type="monotone"
              dataKey="customers"
              name="新客户"
              stroke="#10b981"
              strokeWidth={2}
              dot={{ fill: "#10b981" }}
            />
            <Line
              type="monotone"
              dataKey="contracts"
              name="签约数"
              stroke="#8b5cf6"
              strokeWidth={2}
              dot={{ fill: "#8b5cf6" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

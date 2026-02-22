"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const sources = [
  { name: "线上推广", value: 45, color: "bg-blue-500" },
  { name: "老客户推荐", value: 30, color: "bg-green-500" },
  { name: "线下活动", value: 15, color: "bg-yellow-500" },
  { name: "其他渠道", value: 10, color: "bg-gray-500" },
];

export function SourceAnalysis() {
  return (
    <Card className="h-[400px]">
      <CardHeader>
        <CardTitle>客户来源分析</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {sources.map((source) => (
          <div key={source.name}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">{source.name}</span>
              <span className="text-sm text-gray-500">{source.value}%</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full ${source.color} rounded-full transition-all duration-500`}
                style={{ width: `${source.value}%` }}
              />
            </div>
          </div>
        ))}

        <div className="pt-4 border-t">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <p className="text-sm text-gray-500">最高转化渠道</p>
              <p className="text-lg font-semibold text-gray-900">老客户推荐</p>
              <p className="text-sm text-green-600">58% 转化率</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-500">最高质量渠道</p>
              <p className="text-lg font-semibold text-gray-900">线下活动</p>
              <p className="text-sm text-green-600">¥85万 客单价</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

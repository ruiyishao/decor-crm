"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, TrendingDown } from "lucide-react";

const funnelData = [
  { stage: "新客户", count: 128, rate: 100, color: "bg-blue-500" },
  { stage: "已联系", count: 98, rate: 76.6, color: "bg-blue-400" },
  { stage: "有意向", count: 65, rate: 50.8, color: "bg-indigo-500" },
  { stage: "洽谈中", count: 42, rate: 32.8, color: "bg-purple-500" },
  { stage: "已签约", count: 36, rate: 28.1, color: "bg-green-500" },
];

export function ConversionFunnel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>转化漏斗</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <div className="space-y-4">
              {funnelData.map((item, index) => (
                <div key={item.stage} className="relative">
                  <div className="flex items-center gap-4">
                    <div
                      className={`${item.color} h-12 rounded-lg flex items-center justify-between px-4 text-white transition-all duration-500`}
                      style={{ width: `${item.rate}%`, minWidth: "120px" }}
                    >
                      <span className="font-medium">{item.stage}</span>
                      <span className="text-sm">{item.count}</span>
                    </div>
                    <div className="text-sm text-gray-500">{item.rate}%</div>
                  </div>
                  {index < funnelData.length - 1 && (
                    <div className="flex items-center gap-2 ml-4 my-2">
                      <ArrowRight className="h-4 w-4 text-gray-400" />
                      <span className="text-xs text-gray-500">
                        转化率 {(funnelData[index + 1].rate / item.rate * 100).toFixed(1)}%
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-80 space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm font-medium text-blue-900">整体转化率</p>
              <p className="text-3xl font-bold text-blue-700 mt-1">28.1%</p>
              <p className="text-sm text-blue-600 mt-1">高于行业平均 5.2%</p>
            </div>

            <div className="p-4 bg-yellow-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <TrendingDown className="h-4 w-4 text-yellow-600" />
                <p className="text-sm font-medium text-yellow-900">优化建议</p>
              </div>
              <ul className="text-sm text-yellow-800 space-y-1">
                <li>• "有意向"到"洽谈中"流失率较高，建议加强方案展示</li>
                <li>• 优化报价流程，缩短洽谈周期</li>
                <li>• 加强客户意向度筛选，提高跟进效率</li>
              </ul>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, AlertTriangle, TrendingUp, Sparkles } from "lucide-react";
import Link from "next/link";

const insights = [
  {
    id: "1",
    type: "opportunity",
    title: "高价值客户提醒",
    description: "客户王先生预算充足(120万)，建议优先跟进并安排设计师面谈",
    customerId: "3",
    priority: "high",
  },
  {
    id: "2",
    type: "risk",
    title: "跟进提醒",
    description: "客户张先生3天未跟进，建议今日联系了解装修进展",
    customerId: "1",
    priority: "medium",
  },
  {
    id: "3",
    type: "general",
    title: "转化建议",
    description: "本周有5个客户处于洽谈阶段，建议准备详细报价方案",
    priority: "medium",
  },
  {
    id: "4",
    type: "opportunity",
    title: "客户画像分析",
    description: "通过AI分析，本月线上渠道客户质量提升15%",
    priority: "low",
  },
];

const typeConfig: Record<string, { icon: typeof TrendingUp; color: string; bg: string }> = {
  opportunity: { icon: TrendingUp, color: "text-green-600", bg: "bg-green-50" },
  risk: { icon: AlertTriangle, color: "text-red-600", bg: "bg-red-50" },
  general: { icon: Lightbulb, color: "text-blue-600", bg: "bg-blue-50" },
};

const priorityConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
  high: { label: "高", variant: "destructive" },
  medium: { label: "中", variant: "default" },
  low: { label: "低", variant: "secondary" },
};

export function AIInsights() {
  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-purple-500" />
          AI 智能洞察
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {insights.map((insight) => {
            const TypeIcon = typeConfig[insight.type].icon;
            return (
              <div
                key={insight.id}
                className="p-3 rounded-lg border hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${typeConfig[insight.type].bg}`}>
                    <TypeIcon className={`h-4 w-4 ${typeConfig[insight.type].color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium text-gray-900 text-sm">{insight.title}</p>
                      <Badge variant={priorityConfig[insight.priority].variant} className="text-xs">
                        {priorityConfig[insight.priority].label}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{insight.description}</p>
                    {insight.customerId && (
                      <Link
                        href={`/customers/${insight.customerId}`}
                        className="text-xs text-blue-600 hover:text-blue-700 mt-2 inline-block"
                      >
                        查看客户 →
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, AlertTriangle, TrendingUp, Sparkles, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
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
    title: "流失风险预警",
    description: "客户刘先生3天未跟进，且近期沟通意向度下降，建议立即联系",
    customerId: "5",
    priority: "high",
  },
  {
    id: "3",
    type: "opportunity",
    title: "签约时机提醒",
    description: "客户赵女士已完成设计方案确认，建议本周内安排签约",
    customerId: "4",
    priority: "medium",
  },
  {
    id: "4",
    type: "general",
    title: "销售策略建议",
    description: "本月线上渠道客户质量提升15%，建议加大投放预算",
    priority: "medium",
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
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-purple-500" />
          智能洞察
        </CardTitle>
        <Button variant="ghost" size="icon">
          <RefreshCw className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-3">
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
      </CardContent>
    </Card>
  );
}

"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Phone, MessageSquare, Users, Calendar, Sparkles, Plus } from "lucide-react";
import type { FollowUp } from "@/types";
import { FollowUpDialog } from "./followup-dialog";

const mockFollowUps: FollowUp[] = [
  {
    id: "1",
    customerId: "1",
    customer: { name: "张先生", phone: "13888888888" } as any,
    type: "call",
    content: "客户询问装修报价，对现代简约风格感兴趣，预算80万左右，120平米三室两厅。",
    summary: "客户意向度高，预算充足，偏好现代简约风格",
    sentiment: "positive",
    nextAction: "发送案例和报价方案",
    nextFollowUpAt: "2024-01-16T10:00:00Z",
    createdBy: "sales1",
    createdAt: "2024-01-15T14:30:00Z",
  },
  {
    id: "2",
    customerId: "2",
    customer: { name: "李女士", phone: "13966666666" } as any,
    type: "wechat",
    content: "客户通过微信发送了户型图，询问设计费用和工期。",
    summary: "客户有明确需求，需要设计方案",
    sentiment: "positive",
    nextAction: "预约上门量房",
    nextFollowUpAt: "2024-01-17T09:00:00Z",
    createdBy: "sales2",
    createdAt: "2024-01-15T11:20:00Z",
  },
  {
    id: "3",
    customerId: "3",
    customer: { name: "王先生", phone: "13799999999" } as any,
    type: "meeting",
    content: "在展厅进行面谈，客户对别墅装修有较高要求，关注环保材料和智能家居。",
    summary: "高净值客户，注重品质和服务，需重点跟进",
    sentiment: "positive",
    nextAction: "准备别墅装修案例和智能家居方案",
    nextFollowUpAt: "2024-01-16T14:00:00Z",
    createdBy: "sales1",
    createdAt: "2024-01-14T16:00:00Z",
  },
  {
    id: "4",
    customerId: "5",
    customer: { name: "刘先生", phone: "13577777777" } as any,
    type: "call",
    content: "客户表示正在对比多家公司，对价格比较敏感。",
    summary: "客户处于比价阶段，需要突出性价比优势",
    sentiment: "neutral",
    nextAction: "提供优惠活动信息",
    nextFollowUpAt: "2024-01-16T11:00:00Z",
    createdBy: "sales3",
    createdAt: "2024-01-14T10:15:00Z",
  },
];

const typeConfig = {
  call: { icon: Phone, label: "电话", color: "text-blue-600", bg: "bg-blue-50" },
  wechat: { icon: MessageSquare, label: "微信", color: "text-green-600", bg: "bg-green-50" },
  meeting: { icon: Users, label: "面谈", color: "text-purple-600", bg: "bg-purple-50" },
  visit: { icon: Calendar, label: "上门", color: "text-orange-600", bg: "bg-orange-50" },
  other: { icon: Calendar, label: "其他", color: "text-gray-600", bg: "bg-gray-50" },
};

const sentimentConfig = {
  positive: { label: "积极", variant: "default" as const },
  neutral: { label: "中性", variant: "secondary" as const },
  negative: { label: "消极", variant: "destructive" as const },
};

export function FollowUpList() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>跟进记录</CardTitle>
        <Button onClick={() => setIsDialogOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          新增跟进
        </Button>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all" className="space-y-4">
          <TabsList>
            <TabsTrigger value="all">全部</TabsTrigger>
            <TabsTrigger value="today">今日</TabsTrigger>
            <TabsTrigger value="pending">待跟进</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {mockFollowUps.map((followUp) => {
              const TypeIcon = typeConfig[followUp.type].icon;
              return (
                <div key={followUp.id} className="p-4 rounded-lg border hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-500 text-white">
                          {followUp.customer?.name[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-medium text-gray-900">{followUp.customer?.name}</h4>
                        <p className="text-sm text-gray-500">{followUp.customer?.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${typeConfig[followUp.type].bg}`}>
                        <TypeIcon className={`h-4 w-4 ${typeConfig[followUp.type].color}`} />
                        <span className={`text-sm ${typeConfig[followUp.type].color}`}>{typeConfig[followUp.type].label}</span>
                      </div>
                      <Badge variant={sentimentConfig[followUp.sentiment || "neutral"].variant}>
                        {sentimentConfig[followUp.sentiment || "neutral"].label}
                      </Badge>
                    </div>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div>
                      <p className="text-sm text-gray-900">{followUp.content}</p>
                    </div>

                    {followUp.summary && (
                      <div className="flex items-start gap-2 p-3 bg-purple-50 rounded-lg">
                        <Sparkles className="h-4 w-4 text-purple-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-purple-900">AI 智能摘要</p>
                          <p className="text-sm text-purple-700 mt-1">{followUp.summary}</p>
                        </div>
                      </div>
                    )}

                    {followUp.nextAction && (
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-gray-500">下次行动：</span>
                        <span className="text-gray-900 font-medium">{followUp.nextAction}</span>
                        {followUp.nextFollowUpAt && (
                          <span className="text-gray-500">
                            （{new Date(followUp.nextFollowUpAt).toLocaleDateString()}）
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </TabsContent>

          <TabsContent value="today">
            <div className="text-center py-12 text-gray-500">今日暂无跟进记录</div>
          </TabsContent>

          <TabsContent value="pending">
            <div className="text-center py-12 text-gray-500">暂无待跟进事项</div>
          </TabsContent>
        </Tabs>
      </CardContent>

      <FollowUpDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </Card>
  );
}

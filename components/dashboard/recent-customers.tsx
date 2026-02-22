"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const recentCustomers = [
  {
    id: "1",
    name: "张先生",
    phone: "138****8888",
    status: "new",
    source: "online",
    createdAt: "2小时前",
    budget: "50-80万",
  },
  {
    id: "2",
    name: "李女士",
    phone: "139****6666",
    status: "interested",
    source: "referral",
    createdAt: "5小时前",
    budget: "30-50万",
  },
  {
    id: "3",
    name: "王先生",
    phone: "137****9999",
    status: "negotiating",
    source: "offline",
    createdAt: "昨天",
    budget: "80-120万",
  },
  {
    id: "4",
    name: "赵女士",
    phone: "136****5555",
    status: "signed",
    source: "online",
    createdAt: "2天前",
    budget: "60-90万",
  },
  {
    id: "5",
    name: "刘先生",
    phone: "135****7777",
    status: "contacted",
    source: "referral",
    createdAt: "3天前",
    budget: "40-60万",
  },
];

const statusMap: Record<string, { label: string; variant: "default" | "secondary" | "outline" | "destructive" }> = {
  new: { label: "新客户", variant: "secondary" },
  contacted: { label: "已联系", variant: "outline" },
  interested: { label: "有意向", variant: "default" },
  negotiating: { label: "洽谈中", variant: "default" },
  signed: { label: "已签约", variant: "default" },
  lost: { label: "已流失", variant: "destructive" },
};

const sourceMap: Record<string, string> = {
  online: "线上",
  offline: "线下",
  referral: "推荐",
  other: "其他",
};

export function RecentCustomers() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>最近客户</CardTitle>
        <Link href="/customers" className="text-sm text-blue-600 hover:text-blue-700">
          查看全部 →
        </Link>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentCustomers.map((customer) => (
            <Link
              key={customer.id}
              href={`/customers/${customer.id}`}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-500 text-white">
                    {customer.name[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-gray-900">{customer.name}</p>
                  <p className="text-sm text-gray-500">{customer.phone}</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <div className="flex items-center gap-2">
                  <Badge variant={statusMap[customer.status].variant}>{statusMap[customer.status].label}</Badge>
                  <span className="text-xs text-gray-400">{sourceMap[customer.source]}</span>
                </div>
                <p className="text-sm text-gray-600">预算: {customer.budget}</p>
                <p className="text-xs text-gray-400">{customer.createdAt}</p>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

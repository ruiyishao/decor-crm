"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Phone, MessageSquare, FileText } from "lucide-react";
import Link from "next/link";
import type { Customer } from "@/types";

const mockCustomers: Customer[] = [
  {
    id: "1",
    name: "张先生",
    phone: "13888888888",
    email: "zhang@example.com",
    address: "北京市朝阳区xxx小区",
    source: "online",
    status: "new",
    budget: 800000,
    houseType: "三室两厅",
    area: 120,
    tags: ["高预算", "急装修"],
    intentScore: 85,
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "2",
    name: "李女士",
    phone: "13966666666",
    source: "referral",
    status: "interested",
    budget: 500000,
    houseType: "两室一厅",
    area: 85,
    tags: ["老客户推荐"],
    intentScore: 72,
    createdAt: "2024-01-14T09:00:00Z",
    updatedAt: "2024-01-14T09:00:00Z",
  },
  {
    id: "3",
    name: "王先生",
    phone: "13799999999",
    source: "offline",
    status: "negotiating",
    budget: 1200000,
    houseType: "别墅",
    area: 280,
    tags: ["别墅", "高净值"],
    intentScore: 90,
    createdAt: "2024-01-13T14:00:00Z",
    updatedAt: "2024-01-13T14:00:00Z",
  },
  {
    id: "4",
    name: "赵女士",
    phone: "13655555555",
    source: "online",
    status: "signed",
    budget: 900000,
    houseType: "三室两厅",
    area: 135,
    tags: ["已签约"],
    intentScore: 100,
    createdAt: "2024-01-10T11:00:00Z",
    updatedAt: "2024-01-10T11:00:00Z",
  },
  {
    id: "5",
    name: "刘先生",
    phone: "13577777777",
    source: "referral",
    status: "contacted",
    budget: 600000,
    houseType: "三室一厅",
    area: 105,
    tags: ["比价中"],
    intentScore: 60,
    createdAt: "2024-01-09T16:00:00Z",
    updatedAt: "2024-01-09T16:00:00Z",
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

export function CustomerList() {
  return (
    <Card>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>客户</TableHead>
              <TableHead>联系信息</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>预算/面积</TableHead>
              <TableHead>意向度</TableHead>
              <TableHead>标签</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockCustomers.map((customer) => (
              <TableRow key={customer.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-500 text-white text-sm">
                        {customer.name[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <Link
                        href={`/customers/${customer.id}`}
                        className="font-medium text-gray-900 hover:text-blue-600"
                      >
                        {customer.name}
                      </Link>
                      <p className="text-sm text-gray-500">{sourceMap[customer.source]}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-sm">
                    <p>{customer.phone}</p>
                    {customer.email && <p className="text-gray-500">{customer.email}</p>}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={statusMap[customer.status].variant}>
                    {statusMap[customer.status].label}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="text-sm">
                    <p className="font-medium">¥{(customer.budget || 0) / 10000}万</p>
                    <p className="text-gray-500">{customer.area}㎡ · {customer.houseType}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full"
                        style={{ width: `${customer.intentScore || 0}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium">{customer.intentScore}%</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {customer.tags?.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MessageSquare className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <FileText className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

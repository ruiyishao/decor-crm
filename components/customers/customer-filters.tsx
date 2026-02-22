"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Search } from "lucide-react";
import { useState } from "react";
import { CustomerDialog } from "./customer-dialog";

export function CustomerFilters() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input placeholder="搜索客户姓名、电话..." className="pl-10" />
        </div>
        <Select>
          <SelectTrigger className="w-full sm:w-32">
            <SelectValue placeholder="状态" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部状态</SelectItem>
            <SelectItem value="new">新客户</SelectItem>
            <SelectItem value="contacted">已联系</SelectItem>
            <SelectItem value="interested">有意向</SelectItem>
            <SelectItem value="negotiating">洽谈中</SelectItem>
            <SelectItem value="signed">已签约</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-full sm:w-32">
            <SelectValue placeholder="来源" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部来源</SelectItem>
            <SelectItem value="online">线上</SelectItem>
            <SelectItem value="offline">线下</SelectItem>
            <SelectItem value="referral">推荐</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button onClick={() => setIsDialogOpen(true)}>
        <Plus className="h-4 w-4 mr-2" />
        新增客户
      </Button>

      <CustomerDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </div>
  );
}

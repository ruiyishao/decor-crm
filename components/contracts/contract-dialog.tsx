"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ContractDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ContractDialog({ open, onOpenChange }: ContractDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>新建合同</DialogTitle>
        </DialogHeader>

        <form className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="project">选择项目 *</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="选择项目" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">张先生新房装修</SelectItem>
                <SelectItem value="2">李女士二手房翻新</SelectItem>
                <SelectItem value="3">王先生别墅装修</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="contractNo">合同编号 *</Label>
              <Input id="contractNo" placeholder="如：HT-2024-0001" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">合同金额 (元) *</Label>
              <Input id="amount" type="number" placeholder="请输入合同金额" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startDate">开始日期</Label>
              <Input id="startDate" type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">结束日期</Label>
              <Input id="endDate" type="date" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">合同状态</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="选择合同状态" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">草稿</SelectItem>
                <SelectItem value="sent">已发送</SelectItem>
                <SelectItem value="signed">已签约</SelectItem>
                <SelectItem value="active">生效中</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm font-medium text-gray-700 mb-2">付款条款</p>
            <div className="space-y-2">
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <Label className="text-xs">付款阶段</Label>
                  <Input placeholder="如：签约首付" />
                </div>
                <div>
                  <Label className="text-xs">比例(%)</Label>
                  <Input type="number" placeholder="30" />
                </div>
                <div>
                  <Label className="text-xs">金额(元)</Label>
                  <Input type="number" placeholder="自动计算" disabled />
                </div>
              </div>
            </div>
            <Button type="button" variant="outline" size="sm" className="mt-2">
              添加付款阶段
            </Button>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              取消
            </Button>
            <Button type="submit">创建</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

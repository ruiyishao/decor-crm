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

interface ProjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectDialog({ open, onOpenChange }: ProjectDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>新建项目</DialogTitle>
        </DialogHeader>

        <form className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="customer">选择客户 *</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="选择客户" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">张先生 (13888888888)</SelectItem>
                <SelectItem value="2">李女士 (13966666666)</SelectItem>
                <SelectItem value="3">王先生 (13799999999)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">项目名称 *</Label>
            <Input id="name" placeholder="请输入项目名称" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">装修地址 *</Label>
            <Input id="address" placeholder="请输入装修地址" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="area">建筑面积 (㎡) *</Label>
              <Input id="area" type="number" placeholder="请输入面积" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="budget">项目预算 (元) *</Label>
              <Input id="budget" type="number" placeholder="请输入预算" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startDate">预计开始日期</Label>
              <Input id="startDate" type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">预计结束日期</Label>
              <Input id="endDate" type="date" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">项目状态</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="选择项目状态" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="planning">规划中</SelectItem>
                <SelectItem value="designing">设计中</SelectItem>
                <SelectItem value="materials">材料采购</SelectItem>
                <SelectItem value="construction">施工中</SelectItem>
                <SelectItem value="inspection">验收中</SelectItem>
              </SelectContent>
            </Select>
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

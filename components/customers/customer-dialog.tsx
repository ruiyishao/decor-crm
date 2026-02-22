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
import { Textarea } from "@/components/ui/textarea";

interface CustomerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  customer?: {
    id: string;
    name: string;
    phone: string;
  };
}

export function CustomerDialog({ open, onOpenChange, customer }: CustomerDialogProps) {
  const isEditing = !!customer;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>{isEditing ? "编辑客户" : "新增客户"}</DialogTitle>
        </DialogHeader>

        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">客户姓名 *</Label>
              <Input id="name" placeholder="请输入客户姓名" defaultValue={customer?.name} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">联系电话 *</Label>
              <Input id="phone" placeholder="请输入联系电话" defaultValue={customer?.phone} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">电子邮箱</Label>
              <Input id="email" type="email" placeholder="请输入电子邮箱" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="source">客户来源</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="选择客户来源" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="online">线上推广</SelectItem>
                  <SelectItem value="offline">线下活动</SelectItem>
                  <SelectItem value="referral">老客户推荐</SelectItem>
                  <SelectItem value="other">其他</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">装修地址</Label>
            <Input id="address" placeholder="请输入装修地址" />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="houseType">房屋类型</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="选择房屋类型" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="studio">单身公寓</SelectItem>
                  <SelectItem value="one_bedroom">一室一厅</SelectItem>
                  <SelectItem value="two_bedroom">两室一厅</SelectItem>
                  <SelectItem value="three_bedroom">三室一厅</SelectItem>
                  <SelectItem value="three_bedroom_2">三室两厅</SelectItem>
                  <SelectItem value="villa">别墅</SelectItem>
                  <SelectItem value="other">其他</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="area">建筑面积 (㎡)</Label>
              <Input id="area" type="number" placeholder="请输入面积" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="budget">装修预算 (万元)</Label>
              <Input id="budget" type="number" placeholder="请输入预算" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">备注</Label>
            <Textarea id="notes" placeholder="请输入备注信息" rows={3} />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              取消
            </Button>
            <Button type="submit">{isEditing ? "保存" : "创建"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

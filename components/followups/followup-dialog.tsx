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
import { Sparkles } from "lucide-react";

interface FollowUpDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function FollowUpDialog({ open, onOpenChange }: FollowUpDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>新增跟进记录</DialogTitle>
        </DialogHeader>

        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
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
              <Label htmlFor="type">跟进方式 *</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="选择跟进方式" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="call">电话</SelectItem>
                  <SelectItem value="wechat">微信</SelectItem>
                  <SelectItem value="meeting">面谈</SelectItem>
                  <SelectItem value="visit">上门</SelectItem>
                  <SelectItem value="other">其他</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">跟进内容 *</Label>
            <Textarea
              id="content"
              placeholder="请输入跟进内容，AI将自动生成摘要..."
              rows={4}
            />
            <p className="text-xs text-gray-500">
              输入详细的沟通内容，AI将自动分析客户意向和生成跟进建议
            </p>
          </div>

          <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-100">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-4 w-4 text-purple-500" />
              <span className="text-sm font-medium text-purple-900">AI 智能分析</span>
            </div>
            <p className="text-sm text-gray-600">
              提交后，AI将自动分析沟通内容，生成摘要、情感分析和后续行动建议
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="nextAction">下次行动</Label>
            <Input id="nextAction" placeholder="请输入下次行动" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="nextFollowUp">下次跟进时间</Label>
            <Input id="nextFollowUp" type="datetime-local" />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              取消
            </Button>
            <Button type="submit">保存</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

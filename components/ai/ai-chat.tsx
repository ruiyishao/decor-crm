"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Send, Sparkles, Bot } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const initialMessages: Message[] = [
  {
    id: "1",
    role: "assistant",
    content: "你好！我是你的装修CRM AI助手。我可以帮你：\n\n1. 分析客户意向和跟进建议\n2. 总结沟通记录\n3. 提供销售策略建议\n4. 回答系统使用问题\n\n有什么我可以帮你的吗？",
    timestamp: new Date(),
  },
];

export function AIChat() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: getAIResponse(input),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const getAIResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();
    if (lowerQuery.includes("客户") && lowerQuery.includes("分析")) {
      return "根据近期数据分析：\n\n• 本月新增18个客户，其中线上渠道占45%\n• 意向度最高的客户是王先生（预算120万，意向度90%）\n• 建议优先跟进别墅类客户，转化率较高\n\n需要查看具体客户的详细分析吗？";
    }
    if (lowerQuery.includes("跟进") || lowerQuery.includes("提醒")) {
      return "今日跟进提醒：\n\n• 张先生 - 3天未跟进，建议联系确认预算\n• 李女士 - 待发送设计方案，今日截止\n• 王先生 - 预约明天14:00面谈\n\n要我帮你生成具体的跟进话术吗？";
    }
    if (lowerQuery.includes("销售") || lowerQuery.includes("策略")) {
      return "本月销售策略建议：\n\n1. 重点关注120万以上高预算客户\n2. 优化线上推广投放，提高ROI\n3. 老客户推荐活动效果显著，建议扩大规模\n4. 周末展厅开放日活动，预计可带来5-8个新客户\n\n需要更详细的方案吗？";
    }
    return "我理解你的问题。让我帮你分析一下...\n\n基于当前数据，我建议你关注以下几点：\n\n1. 优先处理意向度高的客户\n2. 定期跟进避免客户流失\n3. 利用客户画像优化沟通策略\n\n有其他具体问题欢迎继续提问！";
  };

  return (
    <Card className="h-[600px] flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-blue-500" />
          AI 智能助手
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.role === "user" ? "flex-row-reverse" : ""
              }`}
            >
              <Avatar className="h-8 w-8 flex-shrink-0">
                {message.role === "user" ? (
                  <AvatarFallback className="bg-gray-200 text-gray-700">管</AvatarFallback>
                ) : (
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-500 text-white">
                    AI
                  </AvatarFallback>
                )}
              </Avatar>
              <div
                className={`max-w-[80%] rounded-lg p-3 ${
                  message.role === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-900"
                }`}
              >
                <div className="whitespace-pre-wrap text-sm">{message.content}</div>
                <div
                  className={`text-xs mt-1 ${
                    message.role === "user" ? "text-blue-200" : "text-gray-400"
                  }`}
                >
                  {message.timestamp.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-3">
              <Avatar className="h-8 w-8 flex-shrink-0">
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-500 text-white">
                  AI
                </AvatarFallback>
              </Avatar>
              <div className="bg-gray-100 rounded-lg p-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-blue-500 animate-pulse" />
                  <span className="text-sm text-gray-500">AI正在思考...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="flex gap-2 mt-4 pt-4 border-t">
          <Input
            placeholder="输入你的问题..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            disabled={isLoading}
          />
          <Button onClick={handleSend} disabled={isLoading || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex flex-wrap gap-2 mt-3">
          {["分析客户数据", "今日跟进提醒", "销售策略建议", "生成客户画像"].map(
            (suggestion) => (
              <Button
                key={suggestion}
                variant="outline"
                size="sm"
                onClick={() => {
                  setInput(suggestion);
                }}
                disabled={isLoading}
              >
                {suggestion}
              </Button>
            )
          )}
        </div>
      </CardContent>
    </Card>
  );
}

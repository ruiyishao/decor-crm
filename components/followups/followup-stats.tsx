"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, MessageCircle, Users, Calendar } from "lucide-react";

const stats = [
  {
    name: "今日跟进",
    value: "8",
    icon: Phone,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    name: "微信沟通",
    value: "15",
    icon: MessageCircle,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    name: "面谈预约",
    value: "3",
    icon: Users,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    name: "待跟进",
    value: "12",
    icon: Calendar,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
];

export function FollowUpStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.name}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.name}</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

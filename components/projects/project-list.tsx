"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Calendar, MapPin, DollarSign } from "lucide-react";
import type { Project } from "@/types";
import { ProjectDialog } from "./project-dialog";

const mockProjects: Project[] = [
  {
    id: "1",
    customerId: "4",
    customer: { name: "赵女士", phone: "13655555555" } as any,
    name: "赵女士家装项目",
    address: "北京市朝阳区xx小区3号楼1501",
    area: 135,
    budget: 900000,
    status: "construction",
    startDate: "2024-01-01",
    endDate: "2024-04-30",
    progress: 65,
    phases: [],
    materials: [],
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z",
  },
  {
    id: "2",
    customerId: "1",
    customer: { name: "张先生", phone: "13888888888" } as any,
    name: "张先生新房装修",
    address: "北京市海淀区xx花园5号楼802",
    area: 120,
    budget: 800000,
    status: "designing",
    startDate: "2024-01-15",
    endDate: "2024-05-15",
    progress: 25,
    phases: [],
    materials: [],
    createdAt: "2024-01-10T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z",
  },
  {
    id: "3",
    customerId: "3",
    customer: { name: "王先生", phone: "13799999999" } as any,
    name: "王先生别墅装修",
    address: "北京市顺义区xx别墅区18号",
    area: 280,
    budget: 1200000,
    status: "planning",
    startDate: "2024-02-01",
    endDate: "2024-08-31",
    progress: 10,
    phases: [],
    materials: [],
    createdAt: "2024-01-14T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z",
  },
  {
    id: "4",
    customerId: "2",
    customer: { name: "李女士", phone: "13966666666" } as any,
    name: "李女士二手房翻新",
    address: "北京市西城区xx小区2号楼601",
    area: 85,
    budget: 500000,
    status: "materials",
    startDate: "2024-01-05",
    endDate: "2024-03-31",
    progress: 45,
    phases: [],
    materials: [],
    createdAt: "2024-01-05T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z",
  },
];

const statusMap: Record<string, { label: string; color: string }> = {
  planning: { label: "规划中", color: "bg-gray-100 text-gray-700" },
  designing: { label: "设计中", color: "bg-blue-100 text-blue-700" },
  materials: { label: "材料采购", color: "bg-yellow-100 text-yellow-700" },
  construction: { label: "施工中", color: "bg-orange-100 text-orange-700" },
  inspection: { label: "验收中", color: "bg-purple-100 text-purple-700" },
  completed: { label: "已完成", color: "bg-green-100 text-green-700" },
};

export function ProjectList() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>项目列表</CardTitle>
        <Button onClick={() => setIsDialogOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          新建项目
        </Button>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all" className="space-y-4">
          <TabsList>
            <TabsTrigger value="all">全部</TabsTrigger>
            <TabsTrigger value="active">进行中</TabsTrigger>
            <TabsTrigger value="completed">已完成</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {mockProjects.map((project) => (
                <div
                  key={project.id}
                  className="p-4 rounded-lg border hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-500 text-white">
                          {project.customer?.name[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-medium text-gray-900">{project.name}</h4>
                        <p className="text-sm text-gray-500">{project.customer?.name}</p>
                      </div>
                    </div>
                    <Badge className={statusMap[project.status].color}>
                      {statusMap[project.status].label}
                    </Badge>
                  </div>

                  <div className="mt-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="h-4 w-4" />
                      <span>{project.address}</span>
                    </div>

                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1 text-gray-600">
                        <DollarSign className="h-4 w-4" />
                        <span>预算 ¥{project.budget / 10000}万</span>
                      </div>
                      <div className="text-gray-600">{project.area}㎡</div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="h-4 w-4" />
                      <span>
                        {project.startDate} ~ {project.endDate}
                      </span>
                    </div>

                    <div className="pt-2">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-600">项目进度</span>
                        <span className="font-medium text-gray-900">{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="active">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {mockProjects
                .filter((p) => p.status !== "completed")
                .map((project) => (
                  <div
                    key={project.id}
                    className="p-4 rounded-lg border hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-500 text-white">
                            {project.customer?.name[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-medium text-gray-900">{project.name}</h4>
                          <p className="text-sm text-gray-500">{project.customer?.name}</p>
                        </div>
                      </div>
                      <Badge className={statusMap[project.status].color}>
                        {statusMap[project.status].label}
                      </Badge>
                    </div>

                    <div className="mt-4 space-y-2">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="h-4 w-4" />
                        <span>{project.address}</span>
                      </div>

                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1 text-gray-600">
                          <DollarSign className="h-4 w-4" />
                          <span>预算 ¥{project.budget / 10000}万</span>
                        </div>
                        <div className="text-gray-600">{project.area}㎡</div>
                      </div>

                      <div className="pt-2">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-gray-600">项目进度</span>
                          <span className="font-medium text-gray-900">{project.progress}%</span>
                        </div>
                        <Progress value={project.progress} className="h-2" />
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </TabsContent>

          <TabsContent value="completed">
            <div className="text-center py-12 text-gray-500">暂无已完成项目</div>
          </TabsContent>
        </Tabs>
      </CardContent>

      <ProjectDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </Card>
  );
}

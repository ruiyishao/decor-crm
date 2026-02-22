import { DashboardLayout } from "@/components/dashboard/layout";
import { ProjectList } from "@/components/projects/project-list";
import { ProjectStats } from "@/components/projects/project-stats";

export default function ProjectsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">项目管理</h1>
          <p className="text-gray-600 mt-1">管理装修项目进度、预算和材料</p>
        </div>

        <ProjectStats />
        <ProjectList />
      </div>
    </DashboardLayout>
  );
}

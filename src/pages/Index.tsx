import { TeacherLayout } from "@/components/layout/TeacherLayout";
import { WelcomeHero } from "@/components/dashboard/WelcomeHero";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { TodaySchedule } from "@/components/dashboard/TodaySchedule";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { QuickActions } from "@/components/dashboard/QuickActions";

const Index = () => {
  return (
    <TeacherLayout>
      <div className="space-y-6">
        <WelcomeHero />
        <DashboardStats />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TodaySchedule />
          </div>
          <div className="space-y-6">
            <QuickActions />
            <RecentActivity />
          </div>
        </div>
      </div>
    </TeacherLayout>
  );
};

export default Index;

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Calendar, FileText, TrendingUp } from "lucide-react";

const stats = [
  {
    title: "Total Students",
    value: "156",
    change: "+12%",
    icon: Users,
    color: "text-primary"
  },
  {
    title: "Today's Classes",
    value: "6",
    change: "2 completed",
    icon: Calendar,
    color: "text-secondary"
  },
  {
    title: "Pending Assignments",
    value: "23",
    change: "Due this week",
    icon: FileText,
    color: "text-accent"
  },
  {
    title: "Avg Performance",
    value: "85%",
    change: "+5% this month",
    icon: TrendingUp,
    color: "text-success"
  }
];

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <Card key={index} className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className={`h-5 w-5 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-1">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";

const activities = [
  {
    type: "assignment",
    title: "Math Assignment #5 submitted",
    student: "Alex Johnson",
    time: "2 min ago",
    status: "new"
  },
  {
    type: "grade",
    title: "Physics Quiz graded",
    student: "Sarah Wilson",
    time: "15 min ago",
    status: "completed"
  },
  {
    type: "attendance",
    title: "Marked attendance for Chemistry",
    student: "Class 10-A",
    time: "1 hour ago",
    status: "completed"
  },
  {
    type: "message",
    title: "New message from parent",
    student: "Emma Davis",
    time: "2 hours ago",
    status: "new"
  },
  {
    type: "assignment",
    title: "Biology Lab Report due tomorrow",
    student: "Class 10-B",
    time: "3 hours ago",
    status: "reminder"
  }
];

const getActivityColor = (type: string) => {
  switch (type) {
    case "assignment":
      return "bg-primary text-primary-foreground";
    case "grade":
      return "bg-secondary text-secondary-foreground";
    case "attendance":
      return "bg-accent text-accent-foreground";
    case "message":
      return "bg-warning text-warning-foreground";
    default:
      return "bg-muted text-muted-foreground";
  }
};

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start gap-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback className={getActivityColor(activity.type)}>
                {activity.student.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium leading-none mb-1">
                {activity.title}
              </p>
              <p className="text-xs text-muted-foreground mb-2">
                {activity.student}
              </p>
              <div className="flex items-center gap-2">
                <Clock className="h-3 w-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  {activity.time}
                </span>
                {activity.status === "new" && (
                  <Badge variant="secondary" className="text-xs">
                    New
                  </Badge>
                )}
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
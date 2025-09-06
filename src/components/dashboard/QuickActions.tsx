import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, UserPlus, FileText, MessageCircle } from "lucide-react";

const quickActions = [
  {
    title: "Add Assignment",
    description: "Create new assignment for your classes",
    icon: FileText,
    action: "Create Assignment",
    variant: "default" as const
  },
  {
    title: "Mark Attendance",
    description: "Quick attendance marking for today's classes",
    icon: UserPlus,
    action: "Mark Attendance",
    variant: "secondary" as const
  },
  {
    title: "Send Announcement",
    description: "Notify students and parents",
    icon: MessageCircle,
    action: "Send Message",
    variant: "outline" as const
  },
  {
    title: "Upload Resource",
    description: "Add study materials and resources",
    icon: Plus,
    action: "Upload File",
    variant: "outline" as const
  }
];

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {quickActions.map((action, index) => (
          <div key={index} className="p-4 border border-border rounded-lg hover:bg-muted/30 transition-colors">
            <div className="flex items-start gap-3 mb-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <action.icon className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-sm mb-1">{action.title}</h4>
                <p className="text-xs text-muted-foreground">{action.description}</p>
              </div>
            </div>
            <Button variant={action.variant} size="sm" className="w-full">
              {action.action}
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
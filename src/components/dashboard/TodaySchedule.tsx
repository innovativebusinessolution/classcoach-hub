import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin } from "lucide-react";

const todayClasses = [
  {
    subject: "Mathematics",
    time: "09:00 - 10:30",
    room: "Room 201",
    students: 28,
    status: "completed" as const
  },
  {
    subject: "Physics",
    time: "11:00 - 12:30",
    room: "Lab 101",
    students: 24,
    status: "completed" as const
  },
  {
    subject: "Chemistry",
    time: "14:00 - 15:30",
    room: "Lab 201",
    students: 26,
    status: "ongoing" as const
  },
  {
    subject: "Biology",
    time: "16:00 - 17:30",
    room: "Room 305",
    students: 30,
    status: "upcoming" as const
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "completed":
      return "bg-success/10 text-success border-success/20";
    case "ongoing":
      return "bg-accent/10 text-accent border-accent/20";
    case "upcoming":
      return "bg-primary/10 text-primary border-primary/20";
    default:
      return "bg-muted text-muted-foreground";
  }
};

export function TodaySchedule() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Today's Schedule
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {todayClasses.map((classItem, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/30 transition-colors"
          >
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h4 className="font-medium">{classItem.subject}</h4>
                <Badge className={getStatusColor(classItem.status)}>
                  {classItem.status}
                </Badge>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {classItem.time}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {classItem.room}
                </span>
                <span>{classItem.students} students</span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
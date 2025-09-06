import { TeacherLayout } from "@/components/layout/TeacherLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Users, Plus } from "lucide-react";

// Sample schedule data
const weekSchedule = {
  Monday: [
    { subject: "Mathematics", time: "09:00-10:30", room: "201", students: 28, color: "bg-primary" },
    { subject: "Physics", time: "11:00-12:30", room: "Lab 101", students: 24, color: "bg-secondary" },
    { subject: "Chemistry", time: "14:00-15:30", room: "Lab 201", students: 26, color: "bg-accent" }
  ],
  Tuesday: [
    { subject: "Biology", time: "10:00-11:30", room: "305", students: 30, color: "bg-success" },
    { subject: "Mathematics", time: "13:00-14:30", room: "201", students: 25, color: "bg-primary" }
  ],
  Wednesday: [
    { subject: "Physics", time: "09:00-10:30", room: "Lab 101", students: 24, color: "bg-secondary" },
    { subject: "Chemistry", time: "11:00-12:30", room: "Lab 201", students: 26, color: "bg-accent" },
    { subject: "Biology", time: "15:00-16:30", room: "305", students: 28, color: "bg-success" }
  ],
  Thursday: [
    { subject: "Mathematics", time: "08:00-09:30", room: "201", students: 28, color: "bg-primary" },
    { subject: "Physics", time: "14:00-15:30", room: "Lab 101", students: 24, color: "bg-secondary" }
  ],
  Friday: [
    { subject: "Chemistry", time: "10:00-11:30", room: "Lab 201", students: 26, color: "bg-accent" },
    { subject: "Biology", time: "13:00-14:30", room: "305", students: 30, color: "bg-success" }
  ]
};

const Schedule = () => {
  return (
    <TeacherLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Class Schedule</h1>
            <p className="text-muted-foreground">Manage your weekly class schedule</p>
          </div>
          <Button className="bg-gradient-primary">
            <Plus className="h-4 w-4 mr-2" />
            Add Class
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {Object.entries(weekSchedule).map(([day, classes]) => (
            <Card key={day} className="h-fit">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  {day}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {classes.map((classItem, index) => (
                  <div
                    key={index}
                    className="p-3 border border-border rounded-lg hover:shadow-sm transition-shadow"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`w-3 h-3 rounded-full ${classItem.color}`} />
                      <h4 className="font-medium text-sm">{classItem.subject}</h4>
                    </div>
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{classItem.time}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span>{classItem.room}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        <span>{classItem.students} students</span>
                      </div>
                    </div>
                  </div>
                ))}
                {classes.length === 0 && (
                  <div className="text-center py-4 text-muted-foreground text-sm">
                    No classes scheduled
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>This Week's Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">12</div>
                <div className="text-sm text-muted-foreground">Total Classes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary">8</div>
                <div className="text-sm text-muted-foreground">Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">4</div>
                <div className="text-sm text-muted-foreground">Remaining</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-success">134</div>
                <div className="text-sm text-muted-foreground">Total Students</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </TeacherLayout>
  );
};

export default Schedule;
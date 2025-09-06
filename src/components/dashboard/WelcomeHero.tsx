import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Users, BookOpen } from "lucide-react";
import heroImage from "@/assets/dashboard-hero.jpg";

export function WelcomeHero() {
  return (
    <Card className="relative overflow-hidden bg-gradient-hero text-white mb-6">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <CardContent className="relative p-8">
        <div className="flex items-center justify-between">
          <div className="space-y-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">Good morning, Ms. Johnson!</h1>
              <p className="text-white/90 text-lg">
                Ready to inspire minds today? Here's your quick overview.
              </p>
            </div>
            
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>6 classes today</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>156 students</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                <span>4 subjects</span>
              </div>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-3">
            <Button variant="secondary" className="bg-white/20 text-white border-white/20 hover:bg-white/30">
              Quick Attendance
            </Button>
            <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
              View Schedule
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
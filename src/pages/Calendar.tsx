import { Calendar as CalendarIcon, Bell, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Calendar() {
  return (
    <div className="min-h-screen bg-background py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <CalendarIcon className="h-12 w-12 text-secondary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Festival Calendar
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay updated with Adae festivals and traditional celebrations throughout the year.
          </p>
        </div>

        {/* Upcoming Events */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-border/50 hover:border-primary/30 hover:shadow-cultural transition-all duration-300">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Adae Kese Festival</CardTitle>
                  <CardDescription>Major traditional celebration</CardDescription>
                </div>
                <Bell className="h-6 w-6 text-secondary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                <Clock className="h-4 w-4" />
                <span>March 15, 2024 - March 17, 2024</span>
              </div>
              <Button className="w-full">Set Reminder</Button>
            </CardContent>
          </Card>

          <Card className="border-border/50 hover:border-primary/30 hover:shadow-cultural transition-all duration-300">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Akwasidae</CardTitle>
                  <CardDescription>Royal court ceremony</CardDescription>
                </div>
                <Bell className="h-6 w-6 text-secondary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                <Clock className="h-4 w-4" />
                <span>March 28, 2024</span>
              </div>
              <Button className="w-full">Set Reminder</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
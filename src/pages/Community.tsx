import { Users, MessageSquare, Video, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Community() {
  return (
    <div className="min-h-screen bg-background py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <Users className="h-12 w-12 text-secondary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Community Hub
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Connect with fellow culture enthusiasts and participate in discussions.
          </p>
        </div>

        {/* Community Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="border-border/50 hover:border-primary/30 hover:shadow-cultural transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4">
                <MessageSquare className="h-6 w-6 text-white" />
              </div>
              <CardTitle>Chat Rooms</CardTitle>
              <CardDescription>Join cultural discussions</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Enter Chat</Button>
            </CardContent>
          </Card>

          <Card className="border-border/50 hover:border-primary/30 hover:shadow-cultural transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-gold flex items-center justify-center mb-4">
                <Video className="h-6 w-6 text-white" />
              </div>
              <CardTitle>Video Calls</CardTitle>
              <CardDescription>Schedule community meetings</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">Schedule Meeting</Button>
            </CardContent>
          </Card>

          <Card className="border-border/50 hover:border-primary/30 hover:shadow-cultural transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <CardTitle>Events</CardTitle>
              <CardDescription>Community gatherings</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">View Events</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
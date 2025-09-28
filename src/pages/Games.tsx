import { Crown, Gamepad2, Users, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Games() {
  return (
    <div className="min-h-screen bg-background py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <Gamepad2 className="h-12 w-12 text-secondary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Traditional Games
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Play traditional Ashanti games and learn about their cultural significance.
          </p>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="border-border/50 hover:border-primary/30 hover:shadow-cultural transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4">
                <Crown className="h-6 w-6 text-white" />
              </div>
              <CardTitle>Oware</CardTitle>
              <CardDescription>Traditional strategy board game</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full mb-2">Play Single Player</Button>
              <Button variant="outline" className="w-full">Play Multiplayer</Button>
            </CardContent>
          </Card>

          <Card className="border-border/50 hover:border-primary/30 hover:shadow-cultural transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-gold flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-white" />
              </div>
              <CardTitle>Ampe</CardTitle>
              <CardDescription>Traditional jumping game</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" disabled>Coming Soon</Button>
            </CardContent>
          </Card>

          <Card className="border-border/50 hover:border-primary/30 hover:shadow-cultural transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <CardTitle>Game Rules</CardTitle>
              <CardDescription>Learn traditional game rules</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">Read Instructions</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
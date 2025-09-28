import { Video, Music, Play, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Stream() {
  return (
    <div className="min-h-screen bg-background py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <Video className="h-12 w-12 text-secondary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Cultural Stream
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Watch videos and listen to music celebrating Ashanti culture.
          </p>
        </div>

        {/* Stream Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="border-border/50 hover:border-primary/30 hover:shadow-cultural transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4">
                <Play className="h-6 w-6 text-white" />
              </div>
              <CardTitle>Watch Videos</CardTitle>
              <CardDescription>Cultural documentaries and performances</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Browse Videos</Button>
            </CardContent>
          </Card>

          <Card className="border-border/50 hover:border-primary/30 hover:shadow-cultural transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-gold flex items-center justify-center mb-4">
                <Music className="h-6 w-6 text-white" />
              </div>
              <CardTitle>Listen to Music</CardTitle>
              <CardDescription>Traditional songs and modern interpretations</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Music Library</Button>
            </CardContent>
          </Card>

          <Card className="border-border/50 hover:border-primary/30 hover:shadow-cultural transition-all duration-300">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4">
                <Upload className="h-6 w-6 text-white" />
              </div>
              <CardTitle>Upload Content</CardTitle>
              <CardDescription>Share your cultural content</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">Upload</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
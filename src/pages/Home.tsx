import { Link } from "react-router-dom"
import { ArrowRight, Crown, Book, Building2, Calendar, Users, Video, MessageCircle, Gamepad2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import heroImage from "@/assets/ashanti-hero.jpg"

const features = [
  {
    title: "Royal History",
    description: "Explore the rich history of Ashanti Kingdom through palace records, historical writings, and royal lineage.",
    icon: Book,
    href: "/history",
    color: "from-primary to-primary-glow"
  },
  {
    title: "Virtual Museum",
    description: "Discover ancient artifacts, royal regalia, and cultural treasures in our interactive museum.",
    icon: Building2,
    href: "/museum",
    color: "from-secondary to-yellow-400"
  },
  {
    title: "Cultural News",
    description: "Stay updated with the latest news and events from the Ashanti cultural community.",
    icon: MessageCircle,
    href: "/news",
    color: "from-primary to-accent"
  },
  {
    title: "Traditional Games",
    description: "Play Oware and other traditional Ashanti games with friends or challenge the computer.",
    icon: Gamepad2,
    href: "/games",
    color: "from-secondary to-orange-400"
  },
  {
    title: "Festival Calendar",
    description: "Keep track of Adae festivals and traditional celebrations throughout the year.",
    icon: Calendar,
    href: "/calendar",
    color: "from-primary to-emerald-400"
  },
  {
    title: "Community Hub",
    description: "Connect with other culture enthusiasts in our vibrant community space.",
    icon: Users,
    href: "/community",
    color: "from-accent to-primary"
  },
  {
    title: "Cultural Stream",
    description: "Watch videos and listen to music celebrating Ashanti culture and traditions.",
    icon: Video,
    href: "/stream",
    color: "from-secondary to-red-400"
  }
]

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Ashanti Kingdom Heritage"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-background/70" />
        </div>
        
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Crown className="h-16 w-16 text-secondary animate-pulse" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              <span className="bg-gradient-hero bg-clip-text text-transparent">
                Ashanti Kingdom
              </span>
              <br />
              <span className="text-foreground">Cultural Heritage</span>
            </h1>
            <p className="max-w-2xl mx-auto text-xl md:text-2xl text-muted-foreground mb-8">
              Discover the rich history, traditions, and cultural treasures of the great Ashanti Kingdom. 
              Explore our heritage through interactive experiences and community connections.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="shadow-cultural hover:shadow-gold transition-all duration-300">
                <Link to="/history" className="flex items-center">
                  Explore History
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="border-primary/20 hover:bg-primary/10">
                <Link to="/museum">
                  Visit Museum
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Explore Our Cultural Platform
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Immerse yourself in the rich tapestry of Ashanti culture through our comprehensive digital platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Link key={feature.title} to={feature.href}>
                <Card className="h-full transition-all duration-300 hover:shadow-cultural hover:-translate-y-2 border-border/50 hover:border-primary/30">
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4 shadow-gold`}>
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-xl font-semibold">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-primary">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Crown className="h-12 w-12 text-white mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Join Our Cultural Community
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Connect with fellow culture enthusiasts, participate in discussions, and help preserve 
            the rich heritage of the Ashanti Kingdom for future generations.
          </p>
          <Button 
            size="lg" 
            variant="secondary" 
            asChild 
            className="shadow-gold hover:shadow-xl transition-all duration-300"
          >
            <Link to="/community" className="flex items-center">
              Join Community
              <Users className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
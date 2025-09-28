import { Clock, User, Tag, TrendingUp, Calendar } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

const featuredNews = {
  title: "Ashanti Cultural Festival 2024 Breaks Attendance Records",
  excerpt: "This year's festival showcased the rich traditions of the Ashanti Kingdom with over 50,000 visitors from around the world.",
  author: "Kofi Mensah",
  date: "2024-01-15",
  readTime: "5 min read",
  category: "Festivals",
  image: "/placeholder.svg"
}

const newsArticles = [
  {
    title: "New Archaeological Discoveries at Ancient Ashanti Site",
    excerpt: "Recent excavations reveal previously unknown artifacts from the 15th century, shedding new light on early Ashanti civilization.",
    author: "Dr. Ama Darko",
    date: "2024-01-12",
    readTime: "8 min read",
    category: "Archaeology"
  },
  {
    title: "Traditional Kente Weavers Win International Recognition",
    excerpt: "Bonwire artisans receive UNESCO cultural heritage award for preserving traditional weaving techniques.",
    author: "Yaw Boateng",
    date: "2024-01-10",
    readTime: "4 min read",
    category: "Culture"
  },
  {
    title: "Manhyia Palace Announces Restoration Project",
    excerpt: "Major restoration work to begin on historic sections of the royal palace, preserving cultural heritage for future generations.",
    author: "Akosua Frimpong",
    date: "2024-01-08",
    readTime: "6 min read",
    category: "Heritage"
  },
  {
    title: "Youth Cultural Education Program Launches",
    excerpt: "New initiative aims to teach Ashanti traditions and history to young people through interactive workshops and activities.",
    author: "Kwame Asante",
    date: "2024-01-05",
    readTime: "3 min read",
    category: "Education"
  },
  {
    title: "Digital Archive Project Preserves Ancient Manuscripts",
    excerpt: "Collaboration with international universities creates digital copies of historical Ashanti documents and texts.",
    author: "Prof. Nana Osei",
    date: "2024-01-03",
    readTime: "7 min read",
    category: "Technology"
  },
  {
    title: "Traditional Medicine Practices Gain Modern Recognition",
    excerpt: "Research validates effectiveness of traditional Ashanti healing methods, bridging ancient wisdom with modern healthcare.",
    author: "Dr. Efua Gyamfi",
    date: "2024-01-01",
    readTime: "9 min read",
    category: "Health"
  }
]

const categories = ["All", "Culture", "Festivals", "Heritage", "Archaeology", "Education", "Technology", "Health"]

const trendingTopics = [
  "Golden Stool History",
  "Adae Festival 2024",
  "Kente Weaving",
  "Royal Ceremonies",
  "Traditional Music"
]

export default function News() {
  return (
    <div className="min-h-screen bg-background py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Cultural News
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay updated with the latest news, events, and discoveries from the Ashanti cultural community.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Featured Article */}
            <Card className="overflow-hidden border-primary/20 shadow-cultural">
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="aspect-video md:aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <TrendingUp className="h-16 w-16 text-muted-foreground" />
                </div>
                <div className="p-6 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="secondary">{featuredNews.category}</Badge>
                    <Badge className="bg-gradient-primary text-white border-0">Featured</Badge>
                  </div>
                  <h2 className="text-2xl font-bold mb-3 leading-tight">
                    {featuredNews.title}
                  </h2>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {featuredNews.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      {featuredNews.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {featuredNews.readTime}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(featuredNews.date).toLocaleDateString()}
                    </div>
                  </div>
                  <Button size="lg">Read Full Article</Button>
                </div>
              </div>
            </Card>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant="outline"
                  size="sm"
                  className="hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Tag className="h-3 w-3 mr-1" />
                  {category}
                </Button>
              ))}
            </div>

            {/* News Articles */}
            <div className="space-y-6">
              {newsArticles.map((article, index) => (
                <Card key={index} className="border-border/50 hover:border-primary/30 hover:shadow-cultural transition-all duration-300 cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-24 h-24 bg-gradient-to-br from-muted to-accent/20 rounded-lg flex items-center justify-center">
                        <TrendingUp className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline">{article.category}</Badge>
                        </div>
                        <h3 className="text-xl font-semibold mb-2 leading-tight hover:text-primary transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-muted-foreground mb-3 leading-relaxed">
                          {article.excerpt}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {article.author}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {article.readTime}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(article.date).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center">
              <Button variant="outline" size="lg">
                Load More Articles
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Trending Topics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-secondary" />
                  Trending Topics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {trendingTopics.map((topic, index) => (
                    <div key={index}>
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-left h-auto p-2 hover:bg-accent hover:text-accent-foreground"
                      >
                        <span className="text-secondary font-bold mr-2">#{index + 1}</span>
                        {topic}
                      </Button>
                      {index < trendingTopics.length - 1 && <Separator className="mt-2" />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Newsletter Signup */}
            <Card className="bg-gradient-primary text-white">
              <CardHeader>
                <CardTitle>Stay Updated</CardTitle>
                <CardDescription className="text-white/90">
                  Get the latest cultural news delivered to your inbox.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="secondary" className="w-full">
                  Subscribe to Newsletter
                </Button>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Links</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button variant="ghost" className="w-full justify-start">
                    Event Calendar
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    Cultural Archives
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    Submit News
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    Contact Editors
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
import { useState } from "react"
import { Building2, MapPin, Search, Filter, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import artifactsImage from "@/assets/ashanti-artifacts.jpg"

const artifacts = [
  {
    id: 1,
    name: "Golden Stool Replica",
    category: "Royal Regalia",
    period: "18th Century",
    description: "Sacred replica of the legendary Golden Stool, symbol of Ashanti unity and power.",
    image: "/placeholder.svg",
    location: "Manhyia Palace Museum"
  },
  {
    id: 2,
    name: "Ceremonial Sword (Akrafena)",
    category: "Weapons",
    period: "19th Century", 
    description: "Ornate ceremonial sword used in royal ceremonies and state functions.",
    image: "/placeholder.svg",
    location: "National Museum"
  },
  {
    id: 3,
    name: "Kente Cloth - Adweneasa Pattern",
    category: "Textiles",
    period: "Traditional",
    description: "Traditional kente pattern meaning 'my skill is exhausted', worn by royalty.",
    image: "/placeholder.svg",
    location: "Kente Museum"
  },
  {
    id: 4,
    name: "Adinkra Symbol Set",
    category: "Symbols",
    period: "Traditional",
    description: "Complete set of traditional Adinkra symbols carved in wood.",
    image: "/placeholder.svg",
    location: "Cultural Center"
  },
  {
    id: 5,
    name: "Royal War Horn (Nkrawben)",
    category: "Instruments",
    period: "18th Century",
    description: "Ivory horn used to communicate in battles and ceremonies.",
    image: "/placeholder.svg",
    location: "Military Museum"
  },
  {
    id: 6,
    name: "Chief's Chair",
    category: "Furniture",
    period: "19th Century",
    description: "Elaborately carved wooden chair reserved for traditional chiefs.",
    image: "/placeholder.svg",
    location: "Manhyia Palace Museum"
  }
]

const museums = [
  {
    name: "Manhyia Palace Museum",
    location: "Kumasi, Ashanti Region",
    description: "The official palace museum showcasing royal regalia and palace artifacts.",
    hours: "9:00 AM - 5:00 PM",
    contact: "+233 32 202 4611"
  },
  {
    name: "Yaa Asantewaa Museum",
    location: "Ejisu, Ashanti Region", 
    description: "Dedicated to the Queen Mother who led the resistance against British colonialism.",
    hours: "8:00 AM - 6:00 PM",
    contact: "+233 32 409 7823"
  },
  {
    name: "National Cultural Centre",
    location: "Kumasi, Ashanti Region",
    description: "Comprehensive collection of Ashanti cultural artifacts and contemporary art.",
    hours: "9:00 AM - 4:30 PM",
    contact: "+233 32 202 2376"
  },
  {
    name: "Kente Museum",
    location: "Bonwire, Ashanti Region",
    description: "World's largest collection of traditional kente cloth and weaving techniques.",
    hours: "10:00 AM - 5:00 PM",
    contact: "+233 24 123 4567"
  }
]

export default function Museum() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedArtifact, setSelectedArtifact] = useState<typeof artifacts[0] | null>(null)

  const categories = ["All", "Royal Regalia", "Weapons", "Textiles", "Symbols", "Instruments", "Furniture"]

  const filteredArtifacts = artifacts.filter(artifact => {
    const matchesSearch = artifact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         artifact.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || artifact.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <Building2 className="h-12 w-12 text-secondary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Virtual Museum
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore the treasures of Ashanti culture through our virtual museum and discover 
            physical locations where you can experience these artifacts in person.
          </p>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="virtual" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="virtual" className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              Virtual Gallery
            </TabsTrigger>
            <TabsTrigger value="locations" className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Museum Locations
            </TabsTrigger>
          </TabsList>

          {/* Virtual Gallery */}
          <TabsContent value="virtual" className="space-y-6">
            {/* Search and Filter */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search artifacts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className="flex items-center gap-2"
                  >
                    <Filter className="h-3 w-3" />
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            {/* Featured Artifact */}
            <Card className="mb-8 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="aspect-video lg:aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <img
                    src={artifactsImage}
                    alt="Featured Artifacts"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <Badge className="w-fit mb-4">Featured Collection</Badge>
                  <h2 className="text-3xl font-bold mb-4">Royal Ashanti Treasures</h2>
                  <p className="text-muted-foreground mb-6 text-lg">
                    Discover the magnificent collection of royal artifacts that tell the story 
                    of the Ashanti Kingdom's rich cultural heritage and artistic excellence.
                  </p>
                  <Button size="lg" className="w-fit">
                    Explore Collection
                  </Button>
                </div>
              </div>
            </Card>

            {/* Artifacts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArtifacts.map((artifact) => (
                <Card 
                  key={artifact.id}
                  className="group cursor-pointer transition-all duration-300 hover:shadow-cultural hover:-translate-y-2"
                  onClick={() => setSelectedArtifact(artifact)}
                >
                  <div className="aspect-square bg-gradient-to-br from-muted to-accent/20 flex items-center justify-center relative overflow-hidden">
                    <Building2 className="h-16 w-16 text-muted-foreground group-hover:scale-110 transition-transform" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg group-hover:text-primary transition-colors">
                          {artifact.name}
                        </CardTitle>
                        <CardDescription>{artifact.period}</CardDescription>
                      </div>
                      <Badge variant="secondary">{artifact.category}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {artifact.description}
                    </p>
                    <div className="mt-3 flex items-center text-xs text-primary">
                      <MapPin className="h-3 w-3 mr-1" />
                      {artifact.location}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredArtifacts.length === 0 && (
              <div className="text-center py-12">
                <Building2 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No artifacts found</h3>
                <p className="text-muted-foreground">Try adjusting your search terms or filters.</p>
              </div>
            )}
          </TabsContent>

          {/* Museum Locations */}
          <TabsContent value="locations" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-foreground">
                  Physical Museum Locations
                </h2>
                <div className="space-y-4">
                  {museums.map((museum, index) => (
                    <Card key={index} className="border-border/50 hover:border-primary/30 transition-colors">
                      <CardHeader>
                        <CardTitle className="text-xl">{museum.name}</CardTitle>
                        <CardDescription className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {museum.location}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground mb-4">{museum.description}</p>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="font-medium">Hours:</span> {museum.hours}
                          </div>
                          <div>
                            <span className="font-medium">Contact:</span> {museum.contact}
                          </div>
                        </div>
                        <Button variant="outline" className="w-full mt-4">
                          Get Directions
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div>
                <div className="sticky top-24">
                  <Card className="overflow-hidden">
                    <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                      <MapPin className="h-16 w-16 text-muted-foreground" />
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold mb-2">Interactive Map</h3>
                      <p className="text-muted-foreground mb-4">
                        Explore museum locations on our interactive map and plan your cultural journey 
                        through the Ashanti Region.
                      </p>
                      <Button className="w-full mb-2">View Full Map</Button>
                      <Button variant="outline" className="w-full">
                        Plan Your Visit
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
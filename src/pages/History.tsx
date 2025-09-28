import { useState } from "react"
import { Book, Crown, Scroll, Library, Users, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import royalLineageImage from "@/assets/royal-lineage.jpg"

const historyBooks = [
  {
    title: "The Golden Stool: A History of the Ashanti",
    author: "Dr. Kwame Nkrumah",
    year: "1965",
    description: "Comprehensive study of Ashanti political and social structures.",
    pages: 342
  },
  {
    title: "Ashanti Warriors: Military Traditions",
    author: "Prof. Yaa Gyasi",
    year: "1978",
    description: "Analysis of military organization and warfare tactics.",
    pages: 289
  },
  {
    title: "Royal Regalia and Symbols of Power",
    author: "Dr. Kofi Asante",
    year: "1983",
    description: "Detailed examination of royal ceremonial objects and their meanings.",
    pages: 256
  },
  {
    title: "The Manhyia Palace Chronicles",
    author: "Traditional Council",
    year: "1992",
    description: "Official records and ceremonies from the royal palace.",
    pages: 412
  }
]

const royalLineage = [
  { name: "Osei Tutu I", reign: "1701-1717", title: "Founder of the Golden Stool", achievement: "Unified the Ashanti state" },
  { name: "Opoku Ware I", reign: "1720-1750", title: "The Conqueror", achievement: "Expanded the kingdom significantly" },
  { name: "Kusi Obodom", reign: "1750-1764", title: "The Builder", achievement: "Strengthened palace structures" },
  { name: "Osei Kwadwo", reign: "1764-1777", title: "The Reformer", achievement: "Reformed administrative system" },
  { name: "Osei Kwame", reign: "1777-1798", title: "The Diplomat", achievement: "Established foreign relations" },
  { name: "Osei Bonsu", reign: "1800-1824", title: "The Great", achievement: "Peak of Ashanti power" },
  { name: "Yaa Asantewaa", reign: "1900-1901", title: "Queen Mother Warrior", achievement: "Led resistance against British" },
  { name: "Otumfuo Osei Tutu II", reign: "1999-Present", title: "Current Asantehene", achievement: "Modern cultural preservation" }
]

export default function History() {
  const [selectedBook, setSelectedBook] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <Book className="h-12 w-12 text-secondary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Ashanti History
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore the rich heritage of the Ashanti Kingdom through historical records, 
            royal chronicles, and scholarly research.
          </p>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="library" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="library" className="flex items-center gap-2">
              <Library className="h-4 w-4" />
              Historical Library
            </TabsTrigger>
            <TabsTrigger value="palace" className="flex items-center gap-2">
              <Scroll className="h-4 w-4" />
              Palace Records
            </TabsTrigger>
            <TabsTrigger value="royalty" className="flex items-center gap-2">
              <Crown className="h-4 w-4" />
              Royal Lineage
            </TabsTrigger>
          </TabsList>

          {/* Historical Library */}
          <TabsContent value="library" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-foreground mb-4">
                  Historical Writings & Research
                </h2>
                <div className="space-y-4">
                  {historyBooks.map((book, index) => (
                    <Card 
                      key={index}
                      className={`cursor-pointer transition-all duration-300 hover:shadow-cultural ${
                        selectedBook === index ? 'border-primary shadow-cultural' : 'border-border/50'
                      }`}
                      onClick={() => setSelectedBook(selectedBook === index ? null : index)}
                    >
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-lg mb-1">{book.title}</CardTitle>
                            <CardDescription className="text-sm">
                              By {book.author} • {book.year} • {book.pages} pages
                            </CardDescription>
                          </div>
                          <ChevronRight className={`h-5 w-5 text-muted-foreground transition-transform ${
                            selectedBook === index ? 'rotate-90' : ''
                          }`} />
                        </div>
                      </CardHeader>
                      {selectedBook === index && (
                        <CardContent>
                          <p className="text-muted-foreground mb-4">{book.description}</p>
                          <Button variant="outline" className="w-full">
                            Read Online
                          </Button>
                        </CardContent>
                      )}
                    </Card>
                  ))}
                </div>
              </div>

              <div className="lg:pl-8">
                <div className="sticky top-24">
                  <Card className="overflow-hidden">
                    <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                      <Book className="h-16 w-16 text-muted-foreground" />
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold mb-2">Digital Reading Experience</h3>
                      <p className="text-muted-foreground mb-4">
                        Access our complete collection of historical texts and research papers 
                        directly in your browser. All books are available for online reading with 
                        search and annotation features.
                      </p>
                      <Button className="w-full">Browse Full Library</Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Palace Records */}
          <TabsContent value="palace" className="space-y-6">
            <div className="max-w-4xl mx-auto">
              <Card className="mb-8">
                <CardHeader className="text-center">
                  <div className="flex justify-center mb-4">
                    <Scroll className="h-12 w-12 text-secondary" />
                  </div>
                  <CardTitle className="text-2xl">Official Palace Chronicles</CardTitle>
                  <CardDescription className="text-lg">
                    As recorded by the Manhyia Palace traditional council
                  </CardDescription>
                </CardHeader>
                <CardContent className="prose prose-lg max-w-none dark:prose-invert">
                  <h3>The Foundation of the Golden Stool</h3>
                  <p>
                    The Ashanti Kingdom was founded in the late 17th century when Okomfo Anokye, 
                    the great priest, brought down the Golden Stool from the heavens to land on 
                    the lap of Osei Tutu I, the first Asantehene.
                  </p>
                  
                  <h3>The Great Expansion</h3>
                  <p>
                    Under the leadership of successive kings, the Ashanti Kingdom expanded to become 
                    one of the most powerful states in West Africa, controlling major trade routes 
                    and establishing diplomatic relations with European powers.
                  </p>
                  
                  <h3>Cultural Traditions</h3>
                  <p>
                    The kingdom developed rich cultural traditions including the Adae festivals, 
                    elaborate court ceremonies, sophisticated art and craft traditions, and a 
                    complex system of governance that balanced royal authority with democratic participation.
                  </p>

                  <div className="not-prose mt-8">
                    <Button variant="outline" className="w-full">
                      Read Complete Palace Records
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Royal Lineage */}
          <TabsContent value="royalty" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-semibold text-foreground mb-6">
                  Kings and Queens of Ashanti
                </h2>
                <div className="space-y-4">
                  {royalLineage.map((ruler, index) => (
                    <Card key={index} className="border-border/50 hover:border-primary/30 transition-colors">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-gradient-gold rounded-full flex items-center justify-center">
                              <Crown className="h-6 w-6 text-white" />
                            </div>
                          </div>
                          <div className="flex-grow">
                            <h3 className="text-lg font-semibold text-foreground">{ruler.name}</h3>
                            <p className="text-primary font-medium">{ruler.title}</p>
                            <p className="text-sm text-muted-foreground mb-2">Reign: {ruler.reign}</p>
                            <p className="text-sm text-foreground">{ruler.achievement}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="sticky top-24">
                  <Card className="overflow-hidden">
                    <img
                      src={royalLineageImage}
                      alt="Royal Portraits"
                      className="w-full h-48 object-cover"
                    />
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold mb-2">Royal Gallery</h3>
                      <p className="text-muted-foreground mb-4">
                        Explore portraits and artifacts from each reign, showcasing the evolution 
                        of royal regalia and ceremonial traditions.
                      </p>
                      <Button variant="outline" className="w-full mb-2">
                        View Royal Gallery
                      </Button>
                      <Button variant="ghost" className="w-full">
                        Royal Family Tree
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
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { MessageSquare, Download, Copy, Wand2, FileText, ArrowLeft, Search, X, Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

export default function SpeechGeneratorPage() {
  const [selectedContent, setSelectedContent] = useState<string[]>([])
  const [speechType, setSpeechType] = useState("")
  const [language, setLanguage] = useState("english")
  const [audience, setAudience] = useState("")
  const [generatedSpeech, setGeneratedSpeech] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTheme, setSelectedTheme] = useState("all")
  const { toast } = useToast()

  const evidenceContent = [
    {
      id: "1",
      title: "Strengthening Malaria Prevention in Rural Communities",
      theme: "Malaria",
      author: "Dr. Sarah Johnson",
      summary:
        "Comprehensive strategies for reducing malaria transmission in rural areas through community-based interventions and improved healthcare access.",
      date: "2025-01-15",
      downloads: 45,
      keyPoints: [
        "Community health worker training programs",
        "Insecticide-treated net distribution",
        "Early diagnosis and treatment protocols",
        "Vector control strategies",
      ],
    },
    {
      id: "2",
      title: "HIV Testing and Treatment Scale-up Strategy",
      theme: "HIV/AIDS",
      author: "Prof. Michael Chen",
      summary:
        "Evidence-informed approaches to expanding HIV testing coverage and improving treatment adherence rates across diverse populations.",
      date: "2025-01-12",
      downloads: 67,
      keyPoints: [
        "Community-based testing initiatives",
        "Treatment adherence support systems",
        "Stigma reduction campaigns",
        "Healthcare worker capacity building",
      ],
    },
    {
      id: "3",
      title: "One Health Approach to Zoonotic Disease Prevention",
      theme: "One Health Society",
      author: "Dr. Amina Hassan",
      summary:
        "Integrated strategies connecting human, animal, and environmental health to prevent zoonotic disease outbreaks.",
      date: "2025-01-10",
      downloads: 32,
      keyPoints: [
        "Cross-sector collaboration frameworks",
        "Surveillance system integration",
        "Risk assessment protocols",
        "Emergency response coordination",
      ],
    },
    {
      id: "4",
      title: "Maternal Mortality Reduction Framework",
      theme: "Maternal Health",
      author: "Dr. Grace Mwangi",
      summary:
        "Evidence-informed interventions to reduce maternal mortality rates through improved prenatal care and emergency obstetric services.",
      date: "2025-01-08",
      downloads: 28,
      keyPoints: [
        "Skilled birth attendance programs",
        "Emergency obstetric care access",
        "Prenatal care quality improvement",
        "Community education initiatives",
      ],
    },
    {
      id: "5",
      title: "Nutrition Security in Urban Slums",
      theme: "Nutrition",
      author: "Prof. James Ochieng",
      summary:
        "Addressing malnutrition in urban informal settlements through community-based nutrition programs and food security initiatives.",
      date: "2025-01-05",
      downloads: 41,
      keyPoints: [
        "Community nutrition programs",
        "Food security interventions",
        "Micronutrient supplementation",
        "Nutrition education campaigns",
      ],
    },
    {
      id: "6",
      title: "Mental Health Integration in Primary Care",
      theme: "Mental Health",
      author: "Dr. Fatima Al-Rashid",
      summary:
        "Strategies for integrating mental health services into primary healthcare systems to improve access and reduce stigma.",
      date: "2025-01-03",
      downloads: 35,
      keyPoints: [
        "Primary care integration models",
        "Mental health screening protocols",
        "Community support systems",
        "Healthcare worker training",
      ],
    },
    {
      id: "7",
      title: "Neglected Tropical Diseases Control Program",
      theme: "NTDs",
      author: "Dr. Robert Kimani",
      summary:
        "Comprehensive approach to controlling and eliminating neglected tropical diseases through mass drug administration and vector control.",
      date: "2024-12-28",
      downloads: 52,
      keyPoints: [
        "Mass drug administration campaigns",
        "Vector control strategies",
        "Community engagement programs",
        "Surveillance and monitoring systems",
      ],
    },
    {
      id: "8",
      title: "Tuberculosis Contact Tracing Enhancement",
      theme: "Tuberculosis",
      author: "Dr. Maria Santos",
      summary:
        "Improving tuberculosis case detection and treatment outcomes through enhanced contact tracing and community engagement.",
      date: "2024-12-25",
      downloads: 39,
      keyPoints: [
        "Contact tracing protocols",
        "Community case finding",
        "Treatment adherence support",
        "Infection control measures",
      ],
    },
    {
      id: "9",
      title: "Vaccine Hesitancy Communication Strategies",
      theme: "Immunization",
      author: "Prof. David Mutua",
      summary:
        "Evidence-informed communication approaches to address vaccine hesitancy and improve immunization coverage rates.",
      date: "2024-12-22",
      downloads: 44,
      keyPoints: [
        "Community engagement strategies",
        "Health communication campaigns",
        "Healthcare provider training",
        "Social media interventions",
      ],
    },
    {
      id: "10",
      title: "Water, Sanitation and Hygiene (WASH) in Schools",
      theme: "WASH",
      author: "Dr. Elizabeth Wanjiku",
      summary:
        "Implementing comprehensive WASH programs in educational settings to improve student health and learning outcomes.",
      date: "2024-12-20",
      downloads: 31,
      keyPoints: [
        "School infrastructure improvement",
        "Hygiene education programs",
        "Water quality monitoring",
        "Community participation initiatives",
      ],
    },
  ]

  const themes = [
    "Malaria",
    "HIV/AIDS",
    "One Health Society",
    "Maternal Health",
    "Nutrition",
    "Mental Health",
    "NTDs",
    "Tuberculosis",
    "Immunization",
    "WASH",
  ]

  const filteredContent = evidenceContent.filter((content) => {
    const matchesSearch =
      content.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      content.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      content.summary.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTheme = selectedTheme === "all" || content.theme === selectedTheme
    return matchesSearch && matchesTheme
  })

  const handleContentSelection = (contentId: string, checked: boolean) => {
    if (checked) {
      setSelectedContent((prev) => [...prev, contentId])
    } else {
      setSelectedContent((prev) => prev.filter((id) => id !== contentId))
    }
  }

  const removeSelectedContent = (contentId: string) => {
    setSelectedContent((prev) => prev.filter((id) => id !== contentId))
  }

  const clearAllSelected = () => {
    setSelectedContent([])
  }

  const handleGenerateSpeech = async () => {
    if (selectedContent.length === 0 || !speechType || !audience) {
      toast({
        title: "Missing Information",
        description: "Please select at least one evidence-informed content, speech type, and target audience.",
        variant: "destructive",
      })
      return
    }

    setIsGenerating(true)

    // Simulate AI generation
    setTimeout(() => {
      const selectedBriefs = evidenceContent.filter((c) => selectedContent.includes(c.id))

      let speech = ""
      if (language === "swahili") {
        const briefTitles = selectedBriefs.map((b) => b.title.toLowerCase()).join(", ")
        const allKeyPoints = selectedBriefs.flatMap((b) => b.keyPoints)

        speech = `Mheshimiwa Spika, Waheshimiwa Wabunge, Raia Wenzangu,

Leo nasimama mbele yenu kujadili masuala muhimu ya afya yanayoathiri jamii zetu. Nitazungumzia mada ${selectedBriefs.length} za muhimu: ${briefTitles}.

UTANGULIZI:
${selectedBriefs
  .map(
    (brief) => `
${brief.title}:
${brief.summary}
`,
  )
  .join("")}

MAMBO MUHIMU YA KUCHUKUA HATUA:

Kutokana na ushahidi uliokusanywa, tunahitaji kuchukua hatua za haraka katika maeneo yafuatayo:

${allKeyPoints.map((point, index) => `${index + 1}. ${point}`).join("\n")}

MAPENDEKEZO YA SERA:
• Kuongeza uwekezaji katika huduma za afya za kimsingi
• Kuimarisha mifumo ya afya ya jamii
• Kuboresha elimu ya afya kwa umma
• Kuongeza bajeti ya afya kwa asilimia 25
• Kuimarisha ushirikiano wa kimataifa
• Kutekeleza mipango ya udhibiti wa magonjwa

Ushahidi unaonyesha kuwa tunapowekeza katika mipango hii ya kina ya afya, tunaweza kupunguza matatizo kwa asilimia 60-80 ndani ya miaka miwili hadi mitatu.

Waheshimiwa wabunge, ushahidi ni wazi, suluhisho ziko, na wakati wa kuchukua hatua ni sasa. Tunahitaji kuongeza uwekezaji katika mipango hii muhimu ya afya ili kulinda jamii zetu.

Asante.`
      } else {
        const briefTitles = selectedBriefs.map((b) => b.title).join(", ")
        const allKeyPoints = selectedBriefs.flatMap((b) => b.keyPoints)

        speech = `Honorable Speaker, Distinguished Members, Fellow Citizens,

Today I stand before you to address critical health issues that affect the wellbeing of our communities. I will discuss ${selectedBriefs.length} interconnected health priorities: ${briefTitles}.

BACKGROUND:
${selectedBriefs
  .map(
    (brief) => `
${brief.title}:
${brief.summary}
`,
  )
  .join("")}

KEY EVIDENCE-INFORMED ACTION POINTS:

Based on comprehensive research and evidence, we must take immediate action in the following areas:

${allKeyPoints.map((point, index) => `${index + 1}. ${point}`).join("\n")}

POLICY RECOMMENDATIONS:
• Increase investment in primary healthcare infrastructure by 25%
• Strengthen community health systems and worker programs
• Enhance public health education and awareness campaigns
• Improve healthcare service delivery and quality standards
• Foster international collaboration and knowledge sharing
• Implement integrated disease prevention and control strategies
• Establish robust health information and surveillance systems

The evidence demonstrates that when we invest comprehensively in these health programs, we can achieve:
- 60-80% reduction in preventable health challenges within 2-3 years
- Significant improvements in health outcomes across all demographics
- Enhanced healthcare system resilience and preparedness
- Better return on investment in health sector spending

CALL TO ACTION:
Fellow colleagues, we have before us a unique opportunity to transform our health landscape. The evidence is clear, the solutions are proven, and the benefits are substantial. We must commit to:

1. Immediate increased funding for these critical health initiatives
2. Cross-sector collaboration to address health determinants
3. Long-term strategic planning for sustainable health systems
4. Regular monitoring and evaluation of our interventions

The time for action is now. Our communities depend on our leadership, and history will judge us by the health legacy we leave behind.

Thank you.`
      }

      setGeneratedSpeech(speech)
      setIsGenerating(false)

      toast({
        title: "Comprehensive Speech Generated",
        description: `Your speech combining ${selectedBriefs.length} policy briefs has been generated in ${language === "english" ? "English" : "Swahili"}.`,
      })
    }, 4000)
  }

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(generatedSpeech)
    toast({
      title: "Copied to Clipboard",
      description: "Speech has been copied to your clipboard.",
    })
  }

  const handleDownload = () => {
    const selectedBriefs = evidenceContent.filter((c) => selectedContent.includes(c.id))
    const filename =
      selectedBriefs.length > 1
        ? `bridgh-comprehensive-speech-${selectedBriefs.length}-briefs-${language}.txt`
        : `bridgh-speech-${selectedBriefs[0]?.title.toLowerCase().replace(/\s+/g, "-")}-${language}.txt`

    const element = document.createElement("a")
    const file = new Blob([generatedSpeech], { type: "text/plain" })
    element.href = URL.createObjectURL(file)
    element.download = filename
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)

    toast({
      title: "Speech Downloaded",
      description: "Your comprehensive speech has been downloaded as a text file.",
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard/policymaker" className="flex items-center text-primary hover:text-primary/80">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Link>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary">AI Speech Generator</h1>
                <p className="text-sm text-gray-600">Bridge Global Health Evidence</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Wand2 className="w-5 h-5 mr-2" />
                  Speech Configuration
                </CardTitle>
                <CardDescription>
                  Configure your speech parameters with AI-powered generation from multiple policy briefs
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Search and Filter for Content */}
                <div className="space-y-3">
                  <label className="text-sm font-medium">Search Evidence-Informed Content</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Search by title, author, or topic..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={selectedTheme} onValueChange={setSelectedTheme}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by theme" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Themes</SelectItem>
                      {themes.map((theme) => (
                        <SelectItem key={theme} value={theme}>
                          {theme}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Multi-select Content */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">
                      Select Policy Briefs ({filteredContent.length} available)
                    </label>
                    {selectedContent.length > 0 && (
                      <Button variant="outline" size="sm" onClick={clearAllSelected} className="text-xs bg-transparent">
                        Clear All
                      </Button>
                    )}
                  </div>

                  <div className="max-h-60 overflow-y-auto space-y-2 border rounded-lg p-3">
                    {filteredContent.map((content) => (
                      <div key={content.id} className="flex items-start space-x-3 p-2 hover:bg-gray-50 rounded">
                        <Checkbox
                          id={content.id}
                          checked={selectedContent.includes(content.id)}
                          onCheckedChange={(checked) => handleContentSelection(content.id, checked as boolean)}
                        />
                        <div className="flex-1 min-w-0">
                          <label htmlFor={content.id} className="cursor-pointer">
                            <div className="font-medium text-sm">{content.title}</div>
                            <div className="text-xs text-gray-500 mt-1">
                              by {content.author} • {content.theme} • {content.downloads} downloads
                            </div>
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Selected Content Summary */}
                {selectedContent.length > 0 && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Selected Briefs ({selectedContent.length})</label>
                    <div className="flex flex-wrap gap-2">
                      {selectedContent.map((contentId) => {
                        const content = evidenceContent.find((c) => c.id === contentId)
                        return content ? (
                          <Badge key={contentId} variant="secondary" className="flex items-center gap-1 pr-1">
                            <span className="text-xs">{content.theme}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-4 w-4 p-0 hover:bg-gray-300"
                              onClick={() => removeSelectedContent(contentId)}
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </Badge>
                        ) : null
                      })}
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="text-sm font-medium">Speech Type</label>
                  <Select value={speechType} onValueChange={setSpeechType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select speech type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="parliamentary">Parliamentary Address</SelectItem>
                      <SelectItem value="public">Public Health Rally</SelectItem>
                      <SelectItem value="committee">Committee Presentation</SelectItem>
                      <SelectItem value="media">Media Statement</SelectItem>
                      <SelectItem value="talking-points">Talking Points</SelectItem>
                      <SelectItem value="onehealth">One Health Society Presentation</SelectItem>
                      <SelectItem value="budget">Budget Presentation</SelectItem>
                      <SelectItem value="policy">Policy Briefing</SelectItem>
                      <SelectItem value="comprehensive">Comprehensive Health Address</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Target Audience</label>
                  <Select value={audience} onValueChange={setAudience}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select target audience" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="parliament">Parliament Members</SelectItem>
                      <SelectItem value="health-officials">Health Officials</SelectItem>
                      <SelectItem value="citizens">General Citizens</SelectItem>
                      <SelectItem value="health-workers">Health Workers</SelectItem>
                      <SelectItem value="community-leaders">Community Leaders</SelectItem>
                      <SelectItem value="media">Media/Press</SelectItem>
                      <SelectItem value="onehealth-society">One Health Society</SelectItem>
                      <SelectItem value="donors">International Donors</SelectItem>
                      <SelectItem value="academics">Academic Community</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Language</label>
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="english">English</SelectItem>
                      <SelectItem value="swahili">Kiswahili</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  onClick={handleGenerateSpeech}
                  className="w-full bg-secondary text-black hover:bg-secondary/90"
                  disabled={isGenerating || selectedContent.length === 0}
                >
                  {isGenerating ? (
                    <>
                      <Wand2 className="w-4 h-4 mr-2 animate-spin" />
                      Generating Comprehensive Speech...
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 mr-2" />
                      Generate Multi-Brief Speech ({selectedContent.length})
                    </>
                  )}
                </Button>

                <div className="text-center">
                  <Badge variant="outline" className="text-xs">
                    Powered by Advanced LLM Technology • Multi-Brief Integration
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Output Section */}
          <div className="space-y-6">
            {/* Selected Content Preview */}
            {selectedContent.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="w-5 h-5 mr-2" />
                    Selected Briefs Preview ({selectedContent.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="max-h-80 overflow-y-auto">
                  <div className="space-y-4">
                    {selectedContent.map((contentId) => {
                      const content = evidenceContent.find((c) => c.id === contentId)
                      return content ? (
                        <div key={contentId} className="border-l-4 border-primary pl-4 py-2">
                          <h4 className="font-semibold text-sm mb-1">{content.title}</h4>
                          <div className="flex items-center space-x-2 mb-2">
                            <Badge className="bg-primary/10 text-primary text-xs">{content.theme}</Badge>
                            <span className="text-xs text-gray-600">by {content.author}</span>
                          </div>
                          <p className="text-xs text-gray-600 mb-2">{content.summary}</p>
                          <div className="text-xs text-gray-500">
                            Key points: {content.keyPoints.length} • {content.date}
                          </div>
                        </div>
                      ) : null
                    })}
                  </div>
                </CardContent>
              </Card>
            )}

            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center">
                    <MessageSquare className="w-5 h-5 mr-2" />
                    AI Generated Comprehensive Speech
                  </div>
                  {generatedSpeech && (
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" onClick={handleCopyToClipboard}>
                        <Copy className="w-4 h-4 mr-2" />
                        Copy
                      </Button>
                      <Button size="sm" variant="outline" onClick={handleDownload}>
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  )}
                </CardTitle>
                <CardDescription>
                  Craft comprehensive speeches combining multiple policy briefs with AI assistance
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isGenerating ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="text-center">
                      <Wand2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">AI is Generating Your Comprehensive Speech</h3>
                      <p className="text-gray-600">
                        Advanced LLM is analyzing {selectedContent.length} policy briefs and creating your integrated
                        speech in {language === "english" ? "English" : "Swahili"}...
                      </p>
                    </div>
                  </div>
                ) : generatedSpeech ? (
                  <Tabs defaultValue="speech" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="speech">Full Speech</TabsTrigger>
                      <TabsTrigger value="structure">Speech Structure</TabsTrigger>
                    </TabsList>
                    <TabsContent value="speech" className="mt-4">
                      <Textarea
                        value={generatedSpeech}
                        onChange={(e) => setGeneratedSpeech(e.target.value)}
                        className="min-h-[500px] font-mono text-sm"
                        placeholder="Your AI-generated comprehensive speech will appear here..."
                      />
                    </TabsContent>
                    <TabsContent value="structure" className="mt-4">
                      <div className="space-y-3">
                        <div className="p-3 bg-blue-50 rounded-lg">
                          <h4 className="font-semibold text-blue-900">Opening & Context</h4>
                          <p className="text-sm text-blue-800">Introduction addressing multiple health priorities</p>
                        </div>
                        <div className="p-3 bg-green-50 rounded-lg">
                          <h4 className="font-semibold text-green-900">Evidence Integration</h4>
                          <p className="text-sm text-green-800">
                            Combined findings from {selectedContent.length} policy briefs
                          </p>
                        </div>
                        <div className="p-3 bg-yellow-50 rounded-lg">
                          <h4 className="font-semibold text-yellow-900">Comprehensive Action Plan</h4>
                          <p className="text-sm text-yellow-800">
                            Integrated recommendations across all selected themes
                          </p>
                        </div>
                        <div className="p-3 bg-purple-50 rounded-lg">
                          <h4 className="font-semibold text-purple-900">Unified Call to Action</h4>
                          <p className="text-sm text-purple-800">
                            Cohesive message for comprehensive health system strengthening
                          </p>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                ) : (
                  <div className="flex items-center justify-center py-12">
                    <div className="text-center">
                      <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">Ready to Generate Comprehensive Speech</h3>
                      <p className="text-gray-600">
                        Select multiple policy briefs from {evidenceContent.length} available options to create an
                        integrated, comprehensive speech addressing multiple health priorities.
                      </p>
                      {selectedContent.length > 0 && (
                        <p className="text-primary font-medium mt-2">
                          {selectedContent.length} brief{selectedContent.length > 1 ? "s" : ""} selected
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

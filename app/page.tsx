import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, FileText, Users, Award, BarChart3, Shield, Globe, Heart, CheckCircle, Star } from "lucide-react"
import { Logo } from "@/components/logo"
import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Logo size="lg" className="flex-shrink-0" />
            <div>
              <h1 className="text-xl font-bold text-primary">Bridgh</h1>
              <p className="text-xs text-gray-600">Bridge Global Health Evidence</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="#features" className="text-gray-600 hover:text-primary transition-colors">
              Features
            </Link>
            <Link href="#about" className="text-gray-600 hover:text-primary transition-colors">
              About
            </Link>
            <Link href="#testimonials" className="text-gray-600 hover:text-primary transition-colors">
              Success Stories
            </Link>
            <div className="flex items-center space-x-3">
              <Link href="/auth/login">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-primary text-primary hover:bg-primary hover:text-white bg-transparent transition-all duration-200"
                >
                  Sign In
                </Button>
              </Link>
              <Link href="/auth/register">
                <Button size="lg" className="bg-primary hover:bg-primary/90 shadow-lg animate-float">
                  Get Started Free
                </Button>
              </Link>
            </div>
          </nav>

          {/* Mobile Sign In */}
          <div className="md:hidden">
            <Link href="/auth/login">
              <Button className="bg-primary hover:bg-primary/90">Sign In</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-bg"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 py-20 text-center text-white">
          <div className="animate-fade-in-up">
            <Badge className="mb-6 bg-secondary text-black shadow-lg">
              🌍 Evidence-Informed Health Actions Platform
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Transforming Global Health with
              <span className="block text-secondary animate-float">Evidence-Informed Actions</span>
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90 leading-relaxed">
              Bridgh connects health professionals, researchers, and decision-makers to create, review, and access
              high-quality evidence-informed content for informed health actions worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/register">
                <Button size="lg" className="bg-secondary text-black hover:bg-secondary/90 shadow-xl text-lg px-8 py-3">
                  Join Bridgh Platform <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-primary bg-transparent text-lg px-8 py-3"
                >
                  Sign In Now
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 hidden lg:block opacity-20">
          <Image
            src="/images/global-health-network.jpg"
            alt="Global Health Network"
            width={600}
            height={400}
            className="animate-float"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="animate-fade-in-up">
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <div className="text-gray-600">Health Professionals</div>
            </div>
            <div className="animate-fade-in-up">
              <div className="text-3xl font-bold text-primary mb-2">1,200+</div>
              <div className="text-gray-600">Evidence-Informed Contents</div>
            </div>
            <div className="animate-fade-in-up">
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-gray-600">Countries Reached</div>
            </div>
            <div className="animate-fade-in-up">
              <div className="text-3xl font-bold text-primary mb-2">95%</div>
              <div className="text-gray-600">User Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Powerful Platform Features</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive tools designed for health professionals, researchers, and decision-makers
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 card-hover">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl">Evidence-Informed Content Hub</CardTitle>
                <CardDescription className="text-gray-600 leading-relaxed">
                  Upload, review, and access peer-reviewed evidence-informed content across key global health areas with
                  advanced search and filtering capabilities.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 card-hover">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-secondary to-secondary/80 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <Users className="w-8 h-8 text-black" />
                </div>
                <CardTitle className="text-xl">Expert Peer Review System</CardTitle>
                <CardDescription className="text-gray-600 leading-relaxed">
                  Rigorous peer review process with expert validation, detailed feedback, and quality assurance to
                  ensure content reliability.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 card-hover">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl">Token Reward System</CardTitle>
                <CardDescription className="text-gray-600 leading-relaxed">
                  Earn tokens for quality contributions, peer reviews, and active platform engagement. Redeem for
                  premium features and recognition.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 card-hover">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-secondary to-secondary/80 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <BarChart3 className="w-8 h-8 text-black" />
                </div>
                <CardTitle className="text-xl">Advanced Analytics Dashboard</CardTitle>
                <CardDescription className="text-gray-600 leading-relaxed">
                  Track your contributions, measure impact, monitor engagement metrics, and visualize your influence on
                  global health outcomes.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 card-hover">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl">AI-Powered Speech Generator</CardTitle>
                <CardDescription className="text-gray-600 leading-relaxed">
                  Transform evidence-informed content into compelling speeches and presentations in multiple languages
                  including English and Swahili.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 card-hover">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-secondary to-secondary/80 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <Globe className="w-8 h-8 text-black" />
                </div>
                <CardTitle className="text-xl">Global Health Network</CardTitle>
                <CardDescription className="text-gray-600 leading-relaxed">
                  Connect with health professionals worldwide, collaborate on projects, and amplify your impact through
                  our global network.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* User Types Section */}
      <section className="py-20 gradient-bg-soft">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Built for Every Health Professional</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tailored experiences for different stakeholders in the global health ecosystem
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-secondary rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-black" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">Action Makers</h3>
              <p className="text-gray-600 leading-relaxed">
                Health leaders, officials, and practitioners implementing evidence-informed actions in their communities
                and organizations.
              </p>
            </div>

            <div className="text-center group">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <FileText className="w-10 h-10 text-black" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <Star className="w-4 h-4 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">Collaborators</h3>
              <p className="text-gray-600 leading-relaxed">
                Researchers, academics, and organizations contributing high-quality evidence-informed content and
                insights.
              </p>
            </div>

            <div className="text-center group">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Shield className="w-10 h-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-secondary rounded-full flex items-center justify-center">
                  <Award className="w-4 h-4 text-black" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">Expert Reviewers</h3>
              <p className="text-gray-600 leading-relaxed">
                Senior experts and specialists ensuring content quality through comprehensive peer review processes.
              </p>
            </div>

            <div className="text-center group">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Heart className="w-10 h-10 text-black" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <Globe className="w-4 h-4 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">One Health Advocates</h3>
              <p className="text-gray-600 leading-relaxed">
                Specialists promoting integrated approaches connecting human, animal, and environmental health.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Hear from health professionals making a difference with Bridgh
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg p-6">
              <div className="flex items-center mb-4">
                <Image
                  src="/images/hon-jacqueline-kainja.jpg"
                  alt="Hon. Jacqueline Kainja"
                  width={60}
                  height={60}
                  className="rounded-full mr-4 object-cover"
                />
                <div>
                  <h4 className="font-semibold">Hon. Jacqueline Kainja</h4>
                  <p className="text-sm text-gray-600">Member of Parliament, Tanzania</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "BRIDGH is a game-changer for legislative decision-making. For the first time, we have direct access to
                policy-relevant evidence that strengthens our contributions in Parliament and ensures our advocacy is
                grounded in science and informed evidence. It empowers us to legislate with clarity, confidence, and
                credibility."
              </p>
              <div className="flex mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>
            </Card>

            <Card className="border-0 shadow-lg p-6">
              <div className="flex items-center mb-4">
                <Image
                  src="/images/dr-nyambura-moremi.jpg"
                  alt="Dr. Nyambura Moremi"
                  width={60}
                  height={60}
                  className="rounded-full mr-4 object-cover"
                />
                <div>
                  <h4 className="font-semibold">Dr. Nyambura Moremi</h4>
                  <p className="text-sm text-gray-600">Senior Epidemiologist, NIMR</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "As a researcher, I've long hoped for a platform that connects our findings to the parliamentarians
                shaping policy. BRIDGH closes that gap. It transforms data into action by making evidence accessible,
                digestible, and usable for policymakers. This is how science drives change."
              </p>
              <div className="flex mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>
            </Card>

            <Card className="border-0 shadow-lg p-6">
              <div className="flex items-center mb-4">
                <Image
                  src="/images/dr-khanafi-said.jpg"
                  alt="Dr. Khanafi Said"
                  width={60}
                  height={60}
                  className="rounded-full mr-4 object-cover"
                />
                <div>
                  <h4 className="font-semibold">Dr. Khanafi Said</h4>
                  <p className="text-sm text-gray-600">Research Development & Innovation Lead, One Health Society</p>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "BRIDGH helps us present and showcase findings and evidence directly to actors making decisions. It's
                not just a tool, it's a strategic compass. Whether we're designing programs or reporting outcomes, it
                ensures our work is informed, targeted, and impactful."
              </p>
              <div className="flex mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-bg"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 py-20 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Global Health?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of health professionals already making a difference with evidence-informed actions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/register">
              <Button size="lg" className="bg-secondary text-black hover:bg-secondary/90 shadow-xl text-lg px-8 py-3">
                Start Your Journey <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-primary bg-transparent text-lg px-8 py-3"
              >
                Sign In Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <Logo size="md" className="flex-shrink-0" />
                <div>
                  <span className="text-xl font-bold">Bridgh</span>
                  <p className="text-sm text-gray-400">Bridge Global Health Evidence</p>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Empowering health professionals worldwide with evidence-informed content and collaborative tools for
                better health outcomes.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-lg">Platform</h4>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <Link href="/auth/login" className="hover:text-white transition-colors">
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link href="/auth/register" className="hover:text-white transition-colors">
                    Register
                  </Link>
                </li>
                <li>
                  <Link href="#features" className="hover:text-white transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#testimonials" className="hover:text-white transition-colors">
                    Success Stories
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-lg">Resources</h4>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    API Reference
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Community
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-lg">Connect</h4>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Support
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Bridgh Global Health Platform. All rights reserved.</p>
            <p className="mt-2 text-sm">Transforming global health through evidence-informed actions</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

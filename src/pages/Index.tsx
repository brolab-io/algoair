import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { 
  Shield, 
  Leaf, 
  Users, 
  BarChart3, 
  Zap, 
  Globe, 
  ArrowRight,
  CheckCircle,
  XCircle,
  Twitter,
  Linkedin,
  MessageCircle,
  Play,
  Star
} from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-lg border-b border-border/50 z-50 transition-all">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-heading font-bold text-primary flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            AlgoAir
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Button variant="ghost" className="font-medium">Live Map</Button>
            <Button variant="ghost" className="font-medium">API Docs</Button>
            <Button variant="outline-primary" size="sm">Get Early Access</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-20 relative overflow-hidden min-h-screen flex items-center">
        {/* Background Elements */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-95" />
        
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
          <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}} />
          <div className="absolute top-1/2 left-3/4 w-64 h-64 bg-secondary/10 rounded-full blur-3xl animate-float" style={{animationDelay: '4s'}} />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto text-center text-white">
            <div className="flex items-center justify-center gap-2 mb-6 animate-fade-in-down">
              <div className="flex items-center gap-1 bg-secondary/20 backdrop-blur-sm border border-secondary/30 rounded-full px-4 py-2">
                <Star className="w-4 h-4 text-secondary-light" />
                <span className="text-sm font-medium text-secondary-light">Trusted by 10,000+ sensors globally</span>
              </div>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-heading font-bold mb-8 animate-fade-in-up leading-tight">
              Breathe Easy with
              <span className="block bg-gradient-to-r from-secondary-light via-accent-light to-primary-glow bg-clip-text text-transparent animate-shimmer bg-[length:200%_100%]">
                Trusted Air Quality Data
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-12 opacity-90 animate-fade-in-up max-w-3xl mx-auto leading-relaxed" style={{animationDelay: "0.2s"}}>
              AlgoAir delivers hyper-local, real-time air quality insights, secured on the eco-friendly Algorand blockchain. 
              Join a global network verifying the air we breathe and earn rewards for your contribution.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-up" style={{animationDelay: "0.4s"}}>
              <Button size="xl" variant="hero" className="group">
                Get Early Access
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="xl" variant="glass" className="group">
                <Play className="mr-2 w-5 h-5" />
                See Live Demo
              </Button>
            </div>

            <div className="flex items-center justify-center gap-8 mt-12 animate-scale-in" style={{animationDelay: "0.6s"}}>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary-light">10K+</div>
                <div className="text-sm opacity-80">Active Sensors</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-light">99.9%</div>
                <div className="text-sm opacity-80">Uptime</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-glow">0</div>
                <div className="text-sm opacity-80">Carbon Footprint</div>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* Problem Section */}
      <section className="py-24 bg-gradient-subtle">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-heading font-bold mb-8 text-foreground">
              The Problem: You Can't Trust the 
              <span className="text-destructive"> Air You Can't See</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Traditional air quality data is often sparse, centralized, and unverifiable. 
              How do you know if the air in your backyard, your child's school, or your morning run route is truly safe?
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Sparse Data",
                description: "Limited government sensors can't cover every neighborhood where people live and work.",
                delay: "0s"
              },
              {
                title: "Lack of Transparency", 
                description: "Black box systems with no visibility into how data is collected and processed.",
                delay: "0.2s"
              },
              {
                title: "No Incentive",
                description: "Communities have no way to contribute to the network or be rewarded for participation.",
                delay: "0.4s"
              }
            ].map((item, index) => (
              <Card key={index} className="text-center p-8 border-destructive/20 bg-gradient-card shadow-soft hover:shadow-medium transition-all duration-500 group animate-fade-in-up" style={{animationDelay: item.delay}}>
                <CardContent className="pt-8">
                  <div className="w-20 h-20 bg-destructive/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-destructive/20 transition-colors">
                    <XCircle className="w-10 h-10 text-destructive" />
                  </div>
                  <h3 className="text-2xl font-heading font-semibold mb-6 text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-heading font-bold mb-8 text-foreground">
              The AlgoAir Solution: 
              <span className="bg-gradient-primary bg-clip-text text-transparent"> Community-Powered Clarity</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We're building a decentralized network of smart sensors, creating a transparent and global map of hyper-local air quality.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {[
              {
                icon: Shield,
                title: "Tamper-Proof Data",
                description: "Every reading is immutably logged on the Algorand blockchain, guaranteeing data integrity and building undeniable trust.",
                color: "primary",
                delay: "0s"
              },
              {
                icon: Leaf,
                title: "Eco-Friendly by Design", 
                description: "Unlike proof-of-work blockchains, Algorand is carbon-negative, so protecting our planet is built into our core technology.",
                color: "secondary",
                delay: "0.1s"
              },
              {
                icon: Users,
                title: "Empowered Community",
                description: "Become a citizen scientist. Deploy a sensor, contribute data, and earn ALGOAIR tokens for building the network.",
                color: "accent",
                delay: "0.2s"
              },
              {
                icon: BarChart3,
                title: "Actionable Insights",
                description: "Access clear, intuitive dashboards and APIs with live maps, historical trends, and personalized health alerts.",
                color: "primary-light",
                delay: "0.3s"
              }
            ].map((item, index) => (
              <Card key={index} className="text-center p-8 hover:shadow-glow transition-all duration-700 group bg-gradient-card border-0 animate-fade-in-up" style={{animationDelay: item.delay}}>
                <CardContent className="pt-8">
                  <div className={`w-24 h-24 bg-gradient-${item.color === 'primary' ? 'primary' : item.color === 'secondary' ? 'accent' : 'primary'} rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:animate-glow transition-all`}>
                    <item.icon className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-heading font-semibold mb-6 text-foreground group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </CardContent>  
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gradient-subtle relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="container mx-auto px-6 relative">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-heading font-bold mb-8 text-foreground">
              How It Works in <span className="text-primary">3 Simple Steps</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {[
              {
                step: "01",
                icon: Zap,
                title: "Deploy & Connect",
                description: "Acquire a certified AlgoAir sensor. Plug it in anywhere—your home, office, or community center—to start collecting data.",
                delay: "0s"
              },
              {
                step: "02", 
                icon: Globe,
                title: "Share & Secure",
                description: "Your sensor automatically streams encrypted, real-time environmental data to the decentralized AlgoAir network.",
                delay: "0.2s"
              },
              {
                step: "03",
                icon: CheckCircle,
                title: "Verify & Earn", 
                description: "Our blockchain protocol validates the data's accuracy. You earn ALGOAIR tokens for your contributions, and everyone gains access to verified insights.",
                delay: "0.4s"
              }
            ].map((item, index) => (
              <div key={index} className="text-center animate-scale-in" style={{animationDelay: item.delay}}>
                <div className="relative mb-8">
                  <div className="text-8xl font-heading font-bold text-primary/10 mb-4">{item.step}</div>  
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-28 h-28 bg-gradient-primary rounded-full flex items-center justify-center shadow-glow animate-float">
                      <item.icon className="w-14 h-14 text-white" />
                    </div>
                  </div>
                </div>
                <h3 className="text-3xl font-heading font-semibold mb-6 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-lg">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-heading font-bold mb-8 text-foreground">
              Join a <span className="text-secondary">Global Movement</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {[
              {
                quote: "AlgoAir gave our neighborhood the data we needed to advocate for cleaner industrial practices. We're no longer in the dark.",
                author: "Maria S.",
                role: "Community Advocate",
                delay: "0s"
              },
              {
                quote: "The API is incredibly robust. We integrated AlgoAir's verified data into our health and fitness app in days.",
                author: "David L.", 
                role: "App Developer",
                delay: "0.2s"
              }
            ].map((testimonial, index) => (
              <Card key={index} className="p-10 bg-gradient-card shadow-medium hover:shadow-strong transition-all duration-500 animate-fade-in-up" style={{animationDelay: testimonial.delay}}>
                <CardContent className="pt-8">
                  <div className="flex mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-secondary fill-secondary" />
                    ))}
                  </div>
                  <p className="text-xl text-muted-foreground mb-8 italic leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">{testimonial.author[0]}</span>
                    </div>
                    <div>
                      <div className="font-heading font-semibold text-foreground">{testimonial.author}</div>
                      <div className="text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Sections */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        <div className="container mx-auto px-6 relative">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-heading font-bold mb-8">
              Ready to Be Part of the Change?
            </h2>
            <p className="text-xl opacity-90 leading-relaxed">Choose your path to get started and help build the future of air quality monitoring:</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <Card className="p-10 bg-white/5 backdrop-blur-lg border border-white/20 hover:bg-white/10 transition-all duration-500 group">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-heading font-semibold mb-8 text-white">For Individuals & Communities</h3>
                <ul className="space-y-6 mb-10 text-white/90">
                  {[
                    "Get Early Access: Be the first to know when sensors are available in your area",
                    "Join the Community: Connect with other environmental advocates and citizen scientists",
                    "Stay Informed: Download the app (coming soon) for personalized air quality alerts"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <CheckCircle className="w-6 h-6 text-secondary-light flex-shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button variant="secondary" size="xl" className="w-full group">
                  Sign Up for Updates
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
            
            <Card className="p-10 bg-white/5 backdrop-blur-lg border border-white/20 hover:bg-white/10 transition-all duration-500 group">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  <BarChart3 className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-heading font-semibold mb-8 text-white">For Developers & Businesses</h3>
                <ul className="space-y-6 mb-10 text-white/90">
                  {[
                    "Access the API: Build powerful applications with trusted, real-time environmental data",
                    "Bulk Sensor Deployments: Partner with us for large-scale monitoring projects"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <CheckCircle className="w-6 h-6 text-accent-light flex-shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex gap-4">
                  <Button variant="premium" size="lg" className="flex-1">
                    Explore API Docs
                  </Button>
                  <Button variant="glass" size="lg" className="flex-1">
                    Contact Sales
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-accent relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-accent opacity-95" />
        <div className="container mx-auto px-6 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-heading font-bold mb-6 text-accent-foreground">Stay Connected</h2>
            <p className="text-accent-foreground/80 mb-12 text-lg leading-relaxed">
              Subscribe to our newsletter for air quality insights, product updates, and community highlights.
            </p>
            <div className="flex gap-4 max-w-lg mx-auto mb-12">
              <Input 
                placeholder="Enter your email address" 
                className="flex-1 bg-white/90 border-white/20 h-14 text-lg placeholder:text-gray-500"
              />
              <Button variant="secondary" size="lg" className="px-8">Subscribe</Button>
            </div>
            <div className="flex justify-center gap-8">
              {[
                { icon: Twitter, label: "Twitter" },
                { icon: Linkedin, label: "LinkedIn" },
                { icon: MessageCircle, label: "Discord" }
              ].map((social, index) => (
                <Button key={index} variant="glass" size="icon" className="w-14 h-14 rounded-2xl hover:scale-110 transition-transform">
                  <social.icon className="w-6 h-6" />
                  <span className="sr-only">{social.label}</span>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-accent rounded-xl flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-heading font-bold">AlgoAir</div>
            </div>
            <div className="text-sm opacity-80 text-center">
              <div className="mb-2">Powered by Algorand • Carbon Negative Blockchain</div>
              <div className="font-medium">Transparent. Sustainable. Empowered.</div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default Index;
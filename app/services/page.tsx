import Link from "next/link"
import { ArrowRight, Code2, Database, Smartphone, Cloud, RefreshCw, TrendingUp, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function ServicesPage() {
  const services = [
    {
      id: "web-dev",
      icon: Code2,
      title: "Web Development",
      description:
        "Build modern, responsive, and high-performance web applications that deliver exceptional user experiences.",
      features: [
        "React, Next.js, and modern JavaScript frameworks",
        "Progressive Web Apps (PWAs)",
        "Responsive design for all devices",
        "SEO optimization and performance tuning",
        "E-commerce solutions",
        "Custom web applications",
      ],
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
    },
    {
      id: "systems",
      icon: Database,
      title: "Systems Development",
      description: "Custom business systems designed to streamline operations, improve efficiency, and drive growth.",
      features: [
        "Enterprise Resource Planning (ERP) systems",
        "Point of Sale (POS) solutions",
        "Customer Relationship Management (CRM)",
        "Inventory management systems",
        "Custom APIs and integrations",
        "Business process automation",
      ],
      technologies: ["Node.js", "PostgreSQL", "MongoDB", "Redis", "GraphQL"],
    },
    {
      id: "mpesa",
      icon: Smartphone,
      title: "Mpesa Integration",
      description: "Seamless mobile money integration to enable secure and convenient payments for your customers.",
      features: [
        "STK Push (Lipa Na M-Pesa Online)",
        "Customer to Business (C2B) payments",
        "Business to Customer (B2C) disbursements",
        "Payment status tracking and reconciliation",
        "Webhook integration for real-time updates",
        "Comprehensive payment reporting",
      ],
      technologies: ["Mpesa API", "Node.js", "Express", "PostgreSQL", "Redis"],
    },
    {
      id: "hosting",
      icon: Cloud,
      title: "Cloud Hosting & Maintenance",
      description: "Reliable, scalable cloud hosting solutions with comprehensive maintenance and support plans.",
      features: [
        "Cloud infrastructure setup and management",
        "Automated backups and disaster recovery",
        "Performance monitoring and optimization",
        "Security updates and patches",
        "24/7 technical support",
        "Scalable hosting plans",
      ],
      technologies: ["AWS", "Vercel", "DigitalOcean", "Docker", "Kubernetes"],
    },
    {
      id: "legacy",
      icon: RefreshCw,
      title: "Legacy System Revamping",
      description:
        "Modernize outdated systems with contemporary architectures, improving performance and maintainability.",
      features: [
        "System architecture assessment",
        "Migration to modern tech stacks",
        "Database optimization and migration",
        "API modernization",
        "UI/UX redesign",
        "Gradual migration strategies",
      ],
      technologies: ["React", "Node.js", "PostgreSQL", "Docker", "Microservices"],
    },
    {
      id: "marketing",
      icon: TrendingUp,
      title: "Marketing as a Service",
      description:
        "Comprehensive digital marketing solutions to increase your online presence and drive business growth.",
      features: [
        "Search Engine Optimization (SEO)",
        "Content marketing and strategy",
        "Social media management",
        "Brand identity and design",
        "Email marketing campaigns",
        "Analytics and performance tracking",
      ],
      technologies: ["Google Analytics", "SEO Tools", "Social Media Platforms", "Email Marketing"],
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" />
        </div>

        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
            Comprehensive <span className="gradient-text">Software Solutions</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            From web development to cloud hosting, we offer end-to-end technology services to transform your business.
          </p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl space-y-20">
          {services.map((service, index) => (
            <div key={service.id} id={service.id} className="scroll-mt-20">
              <Card className="overflow-hidden border-primary/20 hover:border-primary/50 transition-all duration-300">
                <CardHeader className="bg-card/50 border-b border-border">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <service.icon className="w-7 h-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-2xl md:text-3xl mb-2">{service.title}</CardTitle>
                      <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Key Features</h3>
                      <ul className="space-y-3">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-4">Technologies We Use</h3>
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="mt-8">
                        <Link href="/contact">
                          <Button className="w-full sm:w-auto">
                            Get Started with {service.title}
                            <ArrowRight className="ml-2 w-4 h-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Development Process</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              A proven methodology that ensures successful project delivery
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "We understand your business needs, goals, and technical requirements.",
              },
              {
                step: "02",
                title: "Planning",
                description: "We create a detailed project roadmap with timelines and milestones.",
              },
              {
                step: "03",
                title: "Development",
                description: "Our team builds your solution using agile methodologies and best practices.",
              },
              {
                step: "04",
                title: "Launch & Support",
                description: "We deploy your solution and provide ongoing maintenance and support.",
              },
            ].map((phase, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-2xl font-bold text-primary">{phase.step}</span>
                </div>
                <h3 className="text-xl font-semibold">{phase.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
            Let's discuss your project and find the perfect solution for your business needs.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="glow-primary text-lg px-8">
                Request a Quote
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/portfolio">
              <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                View Our Work
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

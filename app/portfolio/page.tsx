"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState("completed")

  const completedProjects = [
    {
      title: "E-Commerce Platform",
      description:
        "A full-featured e-commerce platform with Mpesa integration, inventory management, and real-time analytics.",
      image: "/modern-ecommerce-platform-dashboard.jpg",
      technologies: ["Next.js", "PostgreSQL", "Mpesa API", "Tailwind CSS"],
      category: "Web Development",
      link: "#",
      github: "#",
    },
    {
      title: "Hospital Management System",
      description: "Comprehensive HMS with patient records, appointment scheduling, billing, and pharmacy management.",
      image: "/hospital-management-system-interface.jpg",
      technologies: ["React", "Node.js", "MongoDB", "Express"],
      category: "Systems Development",
      link: "#",
    },
    {
      title: "Restaurant POS System",
      description: "Modern point-of-sale system with order management, kitchen display, and payment processing.",
      image: "/restaurant-pos-system-interface.jpg",
      technologies: ["React", "Node.js", "PostgreSQL", "Mpesa"],
      category: "Systems Development",
      link: "#",
    },
    {
      title: "Real Estate Portal",
      description: "Property listing platform with advanced search, virtual tours, and agent management.",
      image: "/real-estate-portal-interface.jpg",
      technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
      category: "Web Development",
      link: "#",
      github: "#",
    },
    {
      title: "School Management System",
      description: "Complete school ERP with student records, fee management, timetables, and parent portal.",
      image: "/school-management-system-dashboard.jpg",
      technologies: ["React", "Node.js", "PostgreSQL", "Redis"],
      category: "Systems Development",
      link: "#",
    },
    {
      title: "Logistics Tracking App",
      description: "Real-time package tracking system with route optimization and delivery management.",
      image: "/logistics-tracking-app-interface.jpg",
      technologies: ["React Native", "Node.js", "MongoDB", "Google Maps API"],
      category: "Mobile Development",
      link: "#",
    },
  ]

  const ongoingProjects = [
    {
      title: "Fintech Mobile App",
      description: "Digital wallet and microfinance platform with loan management and savings features.",
      image: "/fintech-mobile-app-mockup.jpg",
      technologies: ["React Native", "Node.js", "PostgreSQL", "Mpesa"],
      category: "Mobile Development",
      progress: 75,
    },
    {
      title: "HR Management Platform",
      description: "Cloud-based HR system with payroll, leave management, and performance tracking.",
      image: "/hr-management-platform-interface.jpg",
      technologies: ["Next.js", "Node.js", "PostgreSQL", "AWS"],
      category: "Systems Development",
      progress: 60,
    },
    {
      title: "Inventory Management System",
      description: "Multi-warehouse inventory system with barcode scanning and automated reordering.",
      image: "/inventory-management-system-dashboard.jpg",
      technologies: ["React", "Node.js", "MongoDB", "Redis"],
      category: "Systems Development",
      progress: 85,
    },
  ]

  const pipelineProjects = [
    {
      title: "Telemedicine Platform",
      description:
        "Virtual healthcare platform with video consultations, prescription management, and patient records.",
      image: "/telemedicine-platform-concept.jpg",
      technologies: ["Next.js", "WebRTC", "PostgreSQL", "Stripe"],
      category: "Web Development",
      status: "Planning Phase",
    },
    {
      title: "Agricultural Marketplace",
      description: "B2B platform connecting farmers directly with buyers, including logistics and payment integration.",
      image: "/agricultural-marketplace-concept.jpg",
      technologies: ["Next.js", "Node.js", "PostgreSQL", "Mpesa"],
      category: "Web Development",
      status: "Design Phase",
    },
    {
      title: "Smart Parking System",
      description: "IoT-enabled parking management with real-time availability and automated payment.",
      image: "/smart-parking-system-concept.jpg",
      technologies: ["React", "IoT", "Node.js", "MongoDB"],
      category: "IoT Development",
      status: "Research Phase",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        </div>

        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
            Our <span className="gradient-text">Project Portfolio</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Explore our diverse range of successful projects across various industries and technologies.
          </p>
        </div>
      </section>

      {/* Portfolio Tabs */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12">
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="ongoing">Ongoing</TabsTrigger>
              <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
            </TabsList>

            {/* Completed Projects */}
            <TabsContent value="completed" className="space-y-8">
              <div className="text-center mb-8">
                <p className="text-muted-foreground">{completedProjects.length} successfully delivered projects</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {completedProjects.map((project, index) => (
                  <Card
                    key={index}
                    className="overflow-hidden hover:border-primary/50 transition-all duration-300 group"
                  >
                    <div className="aspect-video bg-muted overflow-hidden">
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-xl font-semibold">{project.title}</h3>
                        <Badge variant="secondary" className="text-xs">
                          {project.category}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <span key={idx} className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter className="flex gap-2">
                      {project.link && (
                        <Button variant="outline" size="sm" className="flex-1 bg-transparent" asChild>
                          <Link href={project.link}>
                            View Case Study
                            <ExternalLink className="ml-2 w-3 h-3" />
                          </Link>
                        </Button>
                      )}
                      {project.github && (
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={project.github}>
                            <Github className="w-4 h-4" />
                          </Link>
                        </Button>
                      )}
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Ongoing Projects */}
            <TabsContent value="ongoing" className="space-y-8">
              <div className="text-center mb-8">
                <p className="text-muted-foreground">{ongoingProjects.length} projects currently in development</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ongoingProjects.map((project, index) => (
                  <Card
                    key={index}
                    className="overflow-hidden hover:border-primary/50 transition-all duration-300 group"
                  >
                    <div className="aspect-video bg-muted overflow-hidden">
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-xl font-semibold">{project.title}</h3>
                        <Badge variant="secondary" className="text-xs">
                          {project.category}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-semibold text-primary">{project.progress}%</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                          <div
                            className="bg-primary rounded-full h-2 transition-all duration-300"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <span key={idx} className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Pipeline Projects */}
            <TabsContent value="pipeline" className="space-y-8">
              <div className="text-center mb-8">
                <p className="text-muted-foreground">{pipelineProjects.length} exciting projects in the pipeline</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pipelineProjects.map((project, index) => (
                  <Card
                    key={index}
                    className="overflow-hidden hover:border-primary/50 transition-all duration-300 group"
                  >
                    <div className="aspect-video bg-muted overflow-hidden">
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-xl font-semibold">{project.title}</h3>
                        <Badge variant="secondary" className="text-xs">
                          {project.category}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                        <span className="text-sm text-accent font-medium">{project.status}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <span key={idx} className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center space-y-2">
              <div className="text-4xl md:text-5xl font-bold gradient-text">50+</div>
              <p className="text-muted-foreground">Projects Delivered</p>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl md:text-5xl font-bold gradient-text">30+</div>
              <p className="text-muted-foreground">Happy Clients</p>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl md:text-5xl font-bold gradient-text">5+</div>
              <p className="text-muted-foreground">Years Experience</p>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl md:text-5xl font-bold gradient-text">98%</div>
              <p className="text-muted-foreground">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Want to See Your Project Here?</h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
            Let's collaborate to bring your vision to life with our proven expertise and innovative approach.
          </p>
          <Link href="/contact">
            <Button size="lg" className="glow-primary text-lg px-8">
              Start Your Project
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}

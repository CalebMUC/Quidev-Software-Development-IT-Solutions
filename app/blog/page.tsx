import { Calendar, Clock, ArrowRight, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"

const blogPosts = [
  {
    id: 1,
    title: "Building Scalable Web Applications with Next.js 15",
    excerpt:
      "Learn how to leverage the latest features in Next.js 15 to build high-performance, scalable web applications.",
    category: "Web Development",
    date: "2024-01-15",
    readTime: "8 min read",
    image: "/blog-nextjs.jpg",
    author: "John Kamau",
  },
  {
    id: 2,
    title: "Integrating M-Pesa Payment Gateway in Your Application",
    excerpt:
      "A comprehensive guide to implementing M-Pesa STK Push and payment callbacks in your web or mobile application.",
    category: "Payment Integration",
    date: "2024-01-10",
    readTime: "12 min read",
    image: "/blog-mpesa.jpg",
    author: "Sarah Wanjiku",
  },
  {
    id: 3,
    title: "Cloud Hosting Best Practices for Kenyan Businesses",
    excerpt:
      "Discover the best cloud hosting strategies and providers for businesses operating in Kenya and East Africa.",
    category: "Cloud Computing",
    date: "2024-01-05",
    readTime: "10 min read",
    image: "/blog-cloud.jpg",
    author: "David Omondi",
  },
  {
    id: 4,
    title: "Modernizing Legacy Systems: A Step-by-Step Approach",
    excerpt:
      "How to successfully migrate from legacy systems to modern architectures without disrupting business operations.",
    category: "System Architecture",
    date: "2023-12-28",
    readTime: "15 min read",
    image: "/blog-legacy.jpg",
    author: "John Kamau",
  },
  {
    id: 5,
    title: "Digital Marketing Strategies for Tech Startups",
    excerpt: "Effective digital marketing techniques to grow your tech startup's online presence and customer base.",
    category: "Digital Marketing",
    date: "2023-12-20",
    readTime: "7 min read",
    image: "/blog-marketing.jpg",
    author: "Sarah Wanjiku",
  },
  {
    id: 6,
    title: "API Security Best Practices in 2024",
    excerpt: "Essential security measures to protect your APIs from common vulnerabilities and attacks.",
    category: "Security",
    date: "2023-12-15",
    readTime: "11 min read",
    image: "/blog-security.jpg",
    author: "David Omondi",
  },
]

const categories = [
  "All",
  "Web Development",
  "Payment Integration",
  "Cloud Computing",
  "System Architecture",
  "Digital Marketing",
  "Security",
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-card/50 to-background">
        <div className="container mx-auto max-w-6xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
            Blog & <span className="text-primary">Resources</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8 text-pretty">
            Insights, tutorials, and best practices from our team of experts. Stay updated with the latest in software
            development and technology.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input type="search" placeholder="Search articles..." className="pl-12 h-12 text-base" />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 px-4 border-b border-border">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                size="sm"
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="bg-card border border-border rounded-2xl overflow-hidden grid md:grid-cols-2 gap-0">
            <div className="relative h-80 md:h-auto">
              <Image
                src={blogPosts[0].image || "/placeholder.svg"}
                alt={blogPosts[0].title}
                fill
                className="object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                  Featured
                </span>
              </div>
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium">
                  {blogPosts[0].category}
                </span>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(blogPosts[0].date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{blogPosts[0].readTime}</span>
                </div>
              </div>
              <h2 className="text-3xl font-bold mb-4 text-balance">{blogPosts[0].title}</h2>
              <p className="text-muted-foreground mb-6 text-pretty">{blogPosts[0].excerpt}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">By {blogPosts[0].author}</span>
                <Button>
                  Read Article
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-12">Latest Articles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post) => (
              <article
                key={post.id}
                className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-all group"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                    <span className="bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-balance group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 text-pretty">{post.excerpt}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <span className="text-xs text-muted-foreground">{post.author}</span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Articles
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
          <p className="text-muted-foreground mb-8 text-pretty">
            Get the latest articles, tutorials, and tech insights delivered directly to your inbox every week.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <Input type="email" placeholder="Enter your email" className="flex-1 h-12" required />
            <Button type="submit" size="lg" className="sm:w-auto">
              Subscribe
            </Button>
          </form>
          <p className="text-xs text-muted-foreground mt-4">No spam. Unsubscribe at any time.</p>
        </div>
      </section>
    </div>
  )
}

import { Handshake, TrendingUp, Users, Award, CheckCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function PartnerPage() {
  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Handshake className="h-4 w-4" />
            Partnership Opportunities
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
            Partner with <span className="text-primary">Quidev</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8 text-pretty">
            Join forces with us to deliver exceptional digital solutions. We're looking for agencies, freelancers, and
            businesses who share our commitment to excellence.
          </p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Partnership Benefits</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: TrendingUp,
                title: "Revenue Sharing",
                description: "Competitive commission structure on all referred projects",
              },
              {
                icon: Users,
                title: "Collaborative Growth",
                description: "Access to our network of clients and technical expertise",
              },
              {
                icon: Award,
                title: "Brand Recognition",
                description: "Co-branding opportunities and joint marketing initiatives",
              },
              {
                icon: CheckCircle,
                title: "Quality Assurance",
                description: "Our proven processes ensure project success",
              },
            ].map((benefit, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors"
              >
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <benefit.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Types */}
      <section className="py-16 px-4 bg-card/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Partnership Models</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Referral Partner",
                description: "Refer clients and earn commission on successful projects",
                features: [
                  "15-20% commission",
                  "No technical involvement",
                  "Marketing support",
                  "Dedicated partner manager",
                ],
              },
              {
                title: "Technology Partner",
                description: "Collaborate on technical projects and share resources",
                features: [
                  "Joint project execution",
                  "Shared technical resources",
                  "Co-development opportunities",
                  "Knowledge exchange programs",
                ],
                featured: true,
              },
              {
                title: "Reseller Partner",
                description: "White-label our services under your brand",
                features: [
                  "White-label solutions",
                  "Custom pricing models",
                  "Priority support",
                  "Exclusive territories",
                ],
              },
            ].map((model, index) => (
              <div
                key={index}
                className={`rounded-2xl p-8 ${
                  model.featured
                    ? "bg-gradient-to-br from-primary/10 to-accent/10 border-2 border-primary"
                    : "bg-card border border-border"
                }`}
              >
                {model.featured && (
                  <div className="inline-block bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold mb-4">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-3">{model.title}</h3>
                <p className="text-muted-foreground mb-6">{model.description}</p>
                <ul className="space-y-3 mb-6">
                  {model.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Apply for Partnership</h2>
            <p className="text-muted-foreground">Fill out the form below and we'll get back to you within 48 hours</p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-8">
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="companyName" className="block text-sm font-medium mb-2">
                    Company Name
                  </label>
                  <Input id="companyName" placeholder="Your Company" required />
                </div>
                <div>
                  <label htmlFor="contactPerson" className="block text-sm font-medium mb-2">
                    Contact Person
                  </label>
                  <Input id="contactPerson" placeholder="John Doe" required />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="partnerEmail" className="block text-sm font-medium mb-2">
                    Email Address
                  </label>
                  <Input id="partnerEmail" type="email" placeholder="john@company.com" required />
                </div>
                <div>
                  <label htmlFor="partnerPhone" className="block text-sm font-medium mb-2">
                    Phone Number
                  </label>
                  <Input id="partnerPhone" type="tel" placeholder="+254 700 000 000" required />
                </div>
              </div>

              <div>
                <label htmlFor="website" className="block text-sm font-medium mb-2">
                  Company Website
                </label>
                <Input id="website" type="url" placeholder="https://yourcompany.com" />
              </div>

              <div>
                <label htmlFor="partnershipType" className="block text-sm font-medium mb-2">
                  Partnership Type
                </label>
                <select
                  id="partnershipType"
                  className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                  required
                >
                  <option value="">Select partnership type</option>
                  <option value="referral">Referral Partner</option>
                  <option value="technology">Technology Partner</option>
                  <option value="reseller">Reseller Partner</option>
                </select>
              </div>

              <div>
                <label htmlFor="partnerMessage" className="block text-sm font-medium mb-2">
                  Tell us about your business
                </label>
                <Textarea
                  id="partnerMessage"
                  placeholder="Describe your business, target market, and why you'd like to partner with us..."
                  rows={6}
                  required
                />
              </div>

              <Button type="submit" className="w-full" size="lg">
                Submit Application
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

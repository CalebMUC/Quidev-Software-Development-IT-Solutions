import { Check, X, Server, Zap, Shield, HardDrive, Globe, Headphones, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Starter",
    price: "KES 2,500",
    period: "/month",
    description: "Perfect for small websites and blogs",
    features: [
      { text: "5 GB SSD Storage", included: true },
      { text: "50 GB Bandwidth", included: true },
      { text: "1 Website", included: true },
      { text: "Free SSL Certificate", included: true },
      { text: "Daily Backups", included: true },
      { text: "Email Support", included: true },
      { text: "cPanel Access", included: false },
      { text: "Priority Support", included: false },
      { text: "Advanced Security", included: false },
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Business",
    price: "KES 5,500",
    period: "/month",
    description: "Ideal for growing businesses",
    features: [
      { text: "25 GB SSD Storage", included: true },
      { text: "200 GB Bandwidth", included: true },
      { text: "5 Websites", included: true },
      { text: "Free SSL Certificate", included: true },
      { text: "Daily Backups", included: true },
      { text: "Email Support", included: true },
      { text: "cPanel Access", included: true },
      { text: "Priority Support", included: true },
      { text: "Advanced Security", included: false },
    ],
    cta: "Get Started",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "KES 12,000",
    period: "/month",
    description: "For high-traffic applications",
    features: [
      { text: "100 GB SSD Storage", included: true },
      { text: "Unlimited Bandwidth", included: true },
      { text: "Unlimited Websites", included: true },
      { text: "Free SSL Certificate", included: true },
      { text: "Daily Backups", included: true },
      { text: "24/7 Phone Support", included: true },
      { text: "cPanel Access", included: true },
      { text: "Priority Support", included: true },
      { text: "Advanced Security", included: true },
    ],
    cta: "Get Started",
    popular: false,
  },
]

const features = [
  {
    icon: Server,
    title: "99.9% Uptime",
    description: "Reliable hosting with guaranteed uptime SLA",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "SSD storage and optimized servers for speed",
  },
  {
    icon: Shield,
    title: "Secure Hosting",
    description: "Free SSL, DDoS protection, and daily backups",
  },
  {
    icon: HardDrive,
    title: "Scalable Resources",
    description: "Easily upgrade as your business grows",
  },
  {
    icon: Globe,
    title: "Kenya-Based Servers",
    description: "Fast loading times for local audiences",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Expert support whenever you need it",
  },
]

export default function HostingPage() {
  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Server className="h-4 w-4" />
            Cloud Hosting Solutions
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
            Reliable <span className="text-primary">Cloud Hosting</span> for Your Business
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8 text-pretty">
            Fast, secure, and scalable hosting solutions powered by Kenya-based servers. Get your website online in
            minutes with our managed hosting services.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 bg-card/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Hosting?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-card border border-border rounded-xl p-6">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Choose Your Plan</h2>
            <p className="text-muted-foreground text-lg">
              Flexible pricing options to match your needs. All plans include free migration.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`rounded-2xl p-8 ${
                  plan.popular
                    ? "bg-gradient-to-br from-primary/10 to-accent/10 border-2 border-primary relative"
                    : "bg-card border border-border"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      {feature.included ? (
                        <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      ) : (
                        <X className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                      )}
                      <span className={`text-sm ${!feature.included && "text-muted-foreground"}`}>{feature.text}</span>
                    </li>
                  ))}
                </ul>

                <Button className="w-full" variant={plan.popular ? "default" : "outline"} size="lg">
                  {plan.cta}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>

          {/* Custom Plans */}
          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-4">Need a custom solution?</p>
            <Button variant="outline" size="lg">
              Contact Sales for Enterprise Plans
            </Button>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 px-4 bg-card/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Additional Services</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Domain Registration",
                price: "KES 1,200/year",
                description: ".com, .co.ke, and more",
              },
              {
                title: "Email Hosting",
                price: "KES 500/month",
                description: "Professional email addresses",
              },
              {
                title: "Website Migration",
                price: "Free",
                description: "We handle the transfer",
              },
              {
                title: "Managed WordPress",
                price: "KES 3,000/month",
                description: "Optimized WP hosting",
              },
            ].map((service, index) => (
              <div key={index} className="bg-card border border-border rounded-xl p-6 text-center">
                <h3 className="font-semibold mb-2">{service.title}</h3>
                <p className="text-2xl font-bold text-primary mb-2">{service.price}</p>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              {
                question: "Can I upgrade my plan later?",
                answer:
                  "Yes! You can upgrade or downgrade your hosting plan at any time. We'll prorate the charges accordingly.",
              },
              {
                question: "Do you offer refunds?",
                answer:
                  "We offer a 30-day money-back guarantee on all hosting plans. If you're not satisfied, we'll refund your payment.",
              },
              {
                question: "Is my data backed up?",
                answer:
                  "Yes, we perform daily automated backups of all websites. You can also create manual backups anytime from your control panel.",
              },
              {
                question: "What payment methods do you accept?",
                answer:
                  "We accept M-Pesa, bank transfers, and major credit cards. All payments are processed securely.",
              },
            ].map((faq, index) => (
              <div key={index} className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-semibold mb-2">{faq.question}</h3>
                <p className="text-sm text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Launch your website today with our reliable hosting services
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              Choose a Plan
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
              Talk to Sales
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, BarChart3, FileText, DollarSign, TrendingUp, Github, Twitter, Linkedin } from "lucide-react"
import { PageTransition } from "@/components/page-transition"
import { GalaxyAnimation } from "@/components/galaxy-animation"

export default function LandingPage() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        {/* Navigation */}
        <nav className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-red-500 via-rose-500 to-orange-400 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">H</span>
                </div>
                <span className="text-xl font-bold text-foreground">HayoTracker</span>
              </div>
              <div className="flex items-center space-x-4">
                <Link href="/login">
                  <Button variant="ghost" className="hover:bg-muted/50 transition-colors">
                    Login
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button className="bg-gradient-to-r from-red-500 via-rose-500 to-orange-400 hover:from-red-600 hover:via-rose-600 hover:to-orange-500 text-white border-0 transition-all duration-300 hover:scale-105 hover:shadow-lg">
                    Sign Up Free
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <GalaxyAnimation />
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-rose-500/10 to-orange-400/10" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
            <div className="text-center max-w-4xl mx-auto">
              <div className="mb-8 animate-fadeInUp" style={{ animationDelay: "0.1s" }}>
                <Badge className="mb-4 bg-gradient-to-r from-red-500 via-rose-500 to-orange-400 text-white border-0 hover:scale-105 transition-transform duration-300">
                  New: Smart Cashflow Forecasts
                </Badge>
              </div>
              <h1
                className="text-4xl md:text-6xl font-bold text-balance mb-6 animate-fadeInUp"
                style={{ animationDelay: "0.2s" }}
              >
                <span className="bg-gradient-to-r from-red-500 via-rose-500 to-orange-400 bg-clip-text text-transparent">
                  Automated Invoicing
                </span>
                <br />
                <span className="text-foreground">& Smart Cashflow Forecasts</span>
              </h1>
              <p
                className="text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto animate-fadeInUp"
                style={{ animationDelay: "0.3s" }}
              >
                Track your payments, predict your future. The all-in-one finance dashboard for freelancers and small
                businesses.
              </p>
              <div
                className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeInUp"
                style={{ animationDelay: "0.4s" }}
              >
                <Link href="/signup">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-red-500 via-rose-500 to-orange-400 hover:from-red-600 hover:via-rose-600 hover:to-orange-500 text-white border-0 px-8 transition-all duration-300 hover:scale-105 hover:shadow-xl"
                  >
                    Sign Up Free
                  </Button>
                </Link>
                <Link href="/login">
                  <Button
                    size="lg"
                    variant="outline"
                    className="px-8 hover:bg-muted/50 transition-all duration-300 hover:scale-105 bg-transparent"
                  >
                    Login
                  </Button>
                </Link>
              </div>
            </div>

            {/* 3D Illustration Placeholder */}
            <div className="mt-16 relative animate-fadeInUp" style={{ animationDelay: "0.5s" }}>
              <div className="mx-auto max-w-4xl">
                <div className="relative bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20 rounded-2xl p-8 border border-border/50 hover:shadow-2xl transition-all duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                    <div className="space-y-4">
                      <div className="bg-white dark:bg-card rounded-lg p-4 shadow-sm border border-border/50 transform rotate-3 hover:rotate-0 transition-all duration-500 hover:scale-105 hover:shadow-lg">
                        <FileText className="w-8 h-8 text-red-500 mb-2" />
                        <h3 className="font-semibold text-sm">Invoice #001</h3>
                        <p className="text-xs text-muted-foreground">$2,500.00</p>
                      </div>
                      <div className="bg-white dark:bg-card rounded-lg p-4 shadow-sm border border-border/50 transform -rotate-2 hover:rotate-0 transition-all duration-500 hover:scale-105 hover:shadow-lg">
                        <FileText className="w-8 h-8 text-rose-500 mb-2" />
                        <h3 className="font-semibold text-sm">Invoice #002</h3>
                        <p className="text-xs text-muted-foreground">$1,800.00</p>
                      </div>
                    </div>
                    <div className="flex justify-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-red-500 via-rose-500 to-orange-400 rounded-full flex items-center justify-center animate-pulse hover:scale-110 transition-transform duration-300">
                        <TrendingUp className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <div className="bg-white dark:bg-card rounded-lg p-6 shadow-lg border border-border/50 hover:scale-105 transition-all duration-300 hover:shadow-xl">
                      <BarChart3 className="w-8 h-8 text-orange-500 mb-4" />
                      <h3 className="font-semibold mb-2">Cashflow Forecast</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Next 30 days</span>
                          <span className="text-green-600 font-medium">+$4,300</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                          <div className="bg-gradient-to-r from-red-500 to-orange-400 h-2 rounded-full w-3/4 animate-pulse"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">
                Everything you need to manage your finances
              </h2>
              <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
                From invoicing to forecasting, we've got your business covered.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: FileText,
                  title: "Smart Invoices",
                  description: "Create professional invoices in seconds with automated calculations and templates.",
                  gradient: "from-red-500 to-rose-500",
                },
                {
                  icon: DollarSign,
                  title: "Payment Tracking",
                  description: "Monitor all your payments in real-time with automatic status updates and reminders.",
                  gradient: "from-rose-500 to-orange-400",
                },
                {
                  icon: TrendingUp,
                  title: "Cashflow Forecasts",
                  description: "Predict your future cash flow with AI-powered analytics and smart insights.",
                  gradient: "from-orange-400 to-red-500",
                },
                {
                  icon: BarChart3,
                  title: "Easy Dashboard",
                  description: "Get a complete overview of your finances with intuitive charts and metrics.",
                  gradient: "from-red-500 to-orange-400",
                },
              ].map((feature, index) => (
                <Card
                  key={feature.title}
                  className="border-border/50 hover:shadow-lg transition-all duration-500 hover:scale-105 hover:-translate-y-2 group animate-fadeInUp"
                  style={{ animationDelay: `${0.1 * (index + 1)}s` }}
                >
                  <CardHeader>
                    <div
                      className={`w-12 h-12 bg-gradient-to-r ${feature.gradient} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="group-hover:text-red-500 transition-colors duration-300">
                      {feature.title}
                    </CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Simple, transparent pricing</h2>
              <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
                Choose the plan that fits your business needs. No hidden fees, cancel anytime.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Free Plan */}
              <Card className="border-border/50 hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="text-2xl">Free</CardTitle>
                  <CardDescription>Perfect for getting started</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">$0</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span>Up to 5 invoices/month</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span>Basic payment tracking</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span>Simple dashboard</span>
                    </li>
                  </ul>
                  <Button className="w-full bg-transparent" variant="outline">
                    Get Started
                  </Button>
                </CardContent>
              </Card>

              {/* Pro Plan */}
              <Card className="border-2 border-gradient-to-r from-red-500 via-rose-500 to-orange-400 relative hover:shadow-xl transition-shadow duration-300">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-red-500 via-rose-500 to-orange-400 text-white border-0">
                    Most Popular
                  </Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl">Pro</CardTitle>
                  <CardDescription>For growing businesses</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">$29</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span>Unlimited invoices</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span>Advanced payment tracking</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span>Cashflow forecasting</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span>Priority support</span>
                    </li>
                  </ul>
                  <Button className="w-full bg-gradient-to-r from-red-500 via-rose-500 to-orange-400 hover:from-red-600 hover:via-rose-600 hover:to-orange-500 text-white border-0">
                    Start Free Trial
                  </Button>
                </CardContent>
              </Card>

              {/* Business Plan */}
              <Card className="border-border/50 hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="text-2xl">Business</CardTitle>
                  <CardDescription>For established companies</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">$99</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span>Everything in Pro</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span>Multi-user access</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span>Advanced analytics</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      <span>Custom integrations</span>
                    </li>
                  </ul>
                  <Button className="w-full bg-transparent" variant="outline">
                    Contact Sales
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-24 bg-gradient-to-br from-red-50/50 to-orange-50/50 dark:from-red-950/10 dark:to-orange-950/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">
                Loved by freelancers and businesses
              </h2>
              <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
                See what our users have to say about HayoTracker
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  quote: "HayoTracker has transformed how I manage my freelance business. The automated invoicing saves me hours every week!",
                  author: "Sarah Johnson",
                  role: "Freelance Designer",
                  avatar: "SJ",
                },
                {
                  quote: "The cashflow forecasting is incredibly accurate. I can now plan my business decisions with confidence.",
                  author: "Mike Chen",
                  role: "Small Business Owner",
                  avatar: "MC",
                },
                {
                  quote: "Finally, a finance tool that understands freelancers. Clean interface, powerful features, and reliable support.",
                  author: "Emma Rodriguez",
                  role: "Content Creator",
                  avatar: "ER",
                },
              ].map((testimonial, index) => (
                <Card
                  key={testimonial.author}
                  className="border-border/50 hover:shadow-lg transition-all duration-500 hover:scale-105 bg-card/50 backdrop-blur-sm"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-5 h-5 text-yellow-400 fill-current"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <blockquote className="text-muted-foreground mb-4 italic">
                      "{testimonial.quote}"
                    </blockquote>
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-r from-red-500 via-rose-500 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <p className="font-semibold">{testimonial.author}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
                Everything you need to know about HayoTracker
              </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-6">
              {[
                {
                  question: "Is HayoTracker free to use?",
                  answer: "Yes! We offer a free plan with up to 5 invoices per month. Our Pro and Business plans unlock unlimited features and advanced analytics.",
                },
                {
                  question: "How accurate are the cashflow forecasts?",
                  answer: "Our AI-powered forecasts are based on your historical data and payment patterns. Most users report 85-95% accuracy in their predictions.",
                },
                {
                  question: "Can I import my existing invoices?",
                  answer: "Absolutely! We support CSV import and integrations with popular accounting software. Contact our support team for help with migration.",
                },
                {
                  question: "Is my financial data secure?",
                  answer: "Security is our top priority. All data is encrypted in transit and at rest, with regular security audits and SOC 2 compliance.",
                },
                {
                  question: "Do you offer customer support?",
                  answer: "Yes! Free users get email support, while Pro and Business plans include priority support with live chat and phone assistance.",
                },
              ].map((faq, index) => (
                <Card key={index} className="border-border/50">
                  <CardHeader>
                    <CardTitle className="text-left text-lg">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-24 bg-gradient-to-r from-red-500 via-rose-500 to-orange-400">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to take control of your finances?
              </h2>
              <p className="text-xl mb-8 text-red-100">
                Join thousands of freelancers and businesses using HayoTracker to streamline their invoicing and forecasting.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/signup">
                  <Button
                    size="lg"
                    className="bg-white text-red-600 hover:bg-gray-100 px-8 transition-all duration-300 hover:scale-105"
                  >
                    Start Free Trial
                  </Button>
                </Link>
                <Link href="/login">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-red-600 bg-white/10 backdrop-blur-sm hover:bg-white hover:text-red-600 px-8 transition-all duration-300 hover:scale-105"
                  >
                    Sign In
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border/40 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-red-500 via-rose-500 to-orange-400 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">H</span>
                  </div>
                  <span className="text-xl font-bold text-foreground">HayoTracker</span>
                </div>
                <p className="text-muted-foreground">
                  The all-in-one finance dashboard for freelancers and small businesses.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Product</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>
                    <Link href="#" className="hover:text-foreground transition-colors">
                      Features
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-foreground transition-colors">
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-foreground transition-colors">
                      Integrations
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Company</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>
                    <Link href="#" className="hover:text-foreground transition-colors">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-foreground transition-colors">
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-foreground transition-colors">
                      Careers
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Legal</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>
                    <Link href="#" className="hover:text-foreground transition-colors">
                      Privacy
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-foreground transition-colors">
                      Terms
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-foreground transition-colors">
                      Security
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Connect</h3>
                <div className="flex space-x-4">
                  <Link
                    href="https://www.linkedin.com/in/ilorioluwole-dev/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-red-500 transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                  </Link>
                  <Link
                    href="https://x.com/heisdadev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-red-500 transition-colors"
                  >
                    <Twitter className="w-5 h-5" />
                  </Link>
                  <Link
                    href="https://github.com/demonichacker"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-red-500 transition-colors"
                  >
                    <Github className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="border-t border-border/40 mt-8 pt-8 text-center text-muted-foreground">
              <p>&copy; 2025 HayoTracker. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </PageTransition>
  )
}

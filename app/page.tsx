"use client";

import { motion } from "framer-motion";
import {
  ShoppingBag,
  Shield,
  Users,
  TrendingUp,
  ArrowRight,
  Sparkles,
  DollarSign,
  Package,
  Star,
  Zap,
  Globe,
  Lock,
  BarChart3,
  Headphones,
  Award,
  Rocket,
  Heart,
  CheckCircle,
  XCircle,
  Calendar,
  FileText,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ChevronRight,
  Play,
  Download,
  Share2,
  BookOpen,
  Lightbulb,
  Target,
  Clock,
  DollarSign as DollarSignIcon,
  TrendingDown,
  Check,
  X,
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-secondary/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
              className="w-20 h-20 gradient-primary rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <Sparkles className="w-10 h-10 text-white" />
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6">
              Taha eCommerce
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
              The ultimate admin-managed eCommerce platform where sellers focus
              on what they do best - growing their business
            </p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/auth/signin?role=seller">
                <button className="px-8 py-4 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition-all transform hover:scale-105 shadow-lg">
                  Start Selling Today
                </button>
              </Link>
              <Link href="/auth/signin?role=admin">
                <button className="px-8 py-4 bg-secondary text-white rounded-xl font-semibold hover:bg-secondary/90 transition-all transform hover:scale-105 shadow-lg">
                  Admin Access
                </button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </header>

      {/* Statistics Section */}
      <section className="py-16 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            <div className="text-center">
              <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-2">500+</h3>
              <p className="text-muted-foreground">Active Sellers</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 gradient-success rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-2">10K+</h3>
              <p className="text-muted-foreground">Products Sold</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 gradient-warning rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-2">$2M+</h3>
              <p className="text-muted-foreground">Total Revenue</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-2">4.9/5</h3>
              <p className="text-muted-foreground">Satisfaction Rate</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Why Choose Taha eCommerce?
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our platform combines the best of both worlds - powerful admin
              management with seller-focused tools for maximum success
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          >
            <motion.div
              className="card p-8 text-center hover:shadow-xl transition-all duration-300"
              whileHover={{ y: -5 }}
            >
              <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-foreground">
                Admin Managed
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Centralized product management and order processing with full
                control over the platform
              </p>
            </motion.div>
            <motion.div
              className="card p-8 text-center hover:shadow-xl transition-all duration-300"
              whileHover={{ y: -5 }}
            >
              <div className="w-16 h-16 gradient-success rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-foreground">
                Seller Focused
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Sellers pick products and earn commissions while we handle the
                technical details
              </p>
            </motion.div>
            <motion.div
              className="card p-8 text-center hover:shadow-xl transition-all duration-300"
              whileHover={{ y: -5 }}
            >
              <div className="w-16 h-16 gradient-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-foreground">
                Secure Payments
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Built-in wallet system with secure transactions and real-time
                tracking
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gradient-to-r from-secondary/5 to-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Simple, efficient, and profitable - our 3-step process makes
              eCommerce easy
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center"
            >
              <div className="w-20 h-20 gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 relative">
                <span className="text-2xl font-bold text-white">1</span>
                <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 w-8 h-0.5 bg-primary hidden md:block"></div>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-foreground">
                Sign Up & Verify
              </h3>
              <p className="text-muted-foreground">
                Create your seller account and get verified by our admin team
                within 24 hours
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-center"
            >
              <div className="w-20 h-20 gradient-success rounded-full flex items-center justify-center mx-auto mb-6 relative">
                <span className="text-2xl font-bold text-white">2</span>
                <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 w-8 h-0.5 bg-success hidden md:block"></div>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-foreground">
                Pick Products
              </h3>
              <p className="text-muted-foreground">
                Browse our curated product catalog and select items to sell with
                competitive pricing
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-center"
            >
              <div className="w-20 h-20 gradient-warning rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-4 text-foreground">
                Earn & Grow
              </h3>
              <p className="text-muted-foreground">
                Start selling, track your earnings, and watch your business grow
                with our support
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Detailed Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Powerful Features
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Everything you need to succeed in eCommerce, all in one platform
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <BarChart3 className="w-6 h-6" />,
                title: "Analytics Dashboard",
                description:
                  "Track sales, performance, and growth with detailed analytics and insights",
              },
              {
                icon: <Lock className="w-6 h-6" />,
                title: "Secure Wallet",
                description:
                  "Built-in wallet system with secure transactions and withdrawal options",
              },
              {
                icon: <Headphones className="w-6 h-6" />,
                title: "24/7 Support",
                description:
                  "Round-the-clock customer support to help you succeed",
              },
              {
                icon: <Globe className="w-6 h-6" />,
                title: "Global Reach",
                description:
                  "Access customers worldwide with our international shipping options",
              },
              {
                icon: <Zap className="w-6 h-6" />,
                title: "Fast Processing",
                description:
                  "Quick order processing and delivery tracking for customer satisfaction",
              },
              {
                icon: <Award className="w-6 h-6" />,
                title: "Quality Assurance",
                description:
                  "All products are verified and quality-checked before listing",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="card p-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">
              What Our Sellers Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Join thousands of successful sellers who trust Taha eCommerce
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Fashion Seller",
                content:
                  "Taha eCommerce transformed my business. The admin support is incredible and I've doubled my sales in just 3 months!",
                rating: 5,
              },
              {
                name: "Mike Chen",
                role: "Electronics Seller",
                content:
                  "The platform is so easy to use. I focus on customer service while they handle all the technical stuff. Perfect partnership!",
                rating: 5,
              },
              {
                name: "Emma Davis",
                role: "Home & Garden",
                content:
                  "Best decision I made for my business. The wallet system is transparent and payments are always on time.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
                className="card p-6 text-center"
              >
                <div className="flex justify-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
                <div>
                  <p className="font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Transparent Pricing
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              No hidden fees, no surprises. Our commission-based model ensures
              you only pay when you earn.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="card p-8 text-center relative"
            >
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                Seller Plan
              </h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-foreground">10%</span>
                <span className="text-muted-foreground"> commission</span>
              </div>
              <ul className="space-y-3 mb-8 text-left">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-success mr-3" />
                  <span>No setup fees</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-success mr-3" />
                  <span>Unlimited products</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-success mr-3" />
                  <span>24/7 support</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-success mr-3" />
                  <span>Secure wallet</span>
                </li>
              </ul>
              <Link href="/auth/signin?role=seller">
                <button className="w-full px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-all">
                  Start Selling
                </button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="card p-8 text-center"
            >
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                Admin Plan
              </h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-foreground">Free</span>
                <span className="text-muted-foreground"> forever</span>
              </div>
              <ul className="space-y-3 mb-8 text-left">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-success mr-3" />
                  <span>Full platform control</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-success mr-3" />
                  <span>Product management</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-success mr-3" />
                  <span>Seller verification</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-success mr-3" />
                  <span>Analytics dashboard</span>
                </li>
              </ul>
              <Link href="/auth/signin?role=admin">
                <button className="w-full px-6 py-3 bg-secondary text-white rounded-lg font-semibold hover:bg-secondary/90 transition-all">
                  Admin Access
                </button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="card p-8 text-center"
            >
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                Enterprise
              </h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-foreground">
                  Custom
                </span>
                <span className="text-muted-foreground"> pricing</span>
              </div>
              <ul className="space-y-3 mb-8 text-left">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-success mr-3" />
                  <span>White-label solution</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-success mr-3" />
                  <span>Custom integrations</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-success mr-3" />
                  <span>Dedicated support</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-success mr-3" />
                  <span>API access</span>
                </li>
              </ul>
              <button className="w-full px-6 py-3 bg-gray-100 text-gray-900 rounded-lg font-semibold hover:bg-gray-200 transition-all">
                Contact Sales
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about our platform
            </p>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                question: "How does the commission system work?",
                answer:
                  "We take a 10% commission on each successful sale. This covers platform maintenance, payment processing, and customer support. You keep 90% of your earnings.",
              },
              {
                question: "How long does seller verification take?",
                answer:
                  "Seller verification typically takes 24-48 hours. Our admin team reviews your application and may request additional documentation if needed.",
              },
              {
                question: "What payment methods are supported?",
                answer:
                  "We support bank transfers and cryptocurrency payments for withdrawals. All payments are processed securely through our integrated wallet system.",
              },
              {
                question: "Can I sell any type of product?",
                answer:
                  "We have a curated product catalog managed by our admin team. All products are quality-checked and comply with our platform guidelines.",
              },
              {
                question: "Is there a minimum withdrawal amount?",
                answer:
                  "Yes, the minimum withdrawal amount is $10. This helps us maintain efficient payment processing and reduce transaction fees.",
              },
              {
                question: "What happens if an order is cancelled?",
                answer:
                  "If an order is cancelled, the funds are automatically returned to your available balance. No commission is charged on cancelled orders.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="card p-6"
              >
                <h3 className="text-lg font-semibold mb-3 text-foreground">
                  {faq.question}
                </h3>
                <p className="text-muted-foreground">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Ready to Start Your Success Story?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of successful sellers and start earning today. Our
              platform is designed to help you grow your business with minimal
              effort.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signin?role=seller">
                <button className="px-8 py-4 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition-all transform hover:scale-105 shadow-lg flex items-center gap-2">
                  <Rocket className="w-5 h-5" />
                  Start Selling Now
                </button>
              </Link>
              <Link href="/auth/signin?role=admin">
                <button className="px-8 py-4 bg-secondary text-white rounded-xl font-semibold hover:bg-secondary/90 transition-all transform hover:scale-105 shadow-lg flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Admin Access
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Why Choose Taha eCommerce?
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              See how we compare to traditional eCommerce platforms
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="overflow-x-auto"
          >
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 font-semibold text-foreground">
                    Features
                  </th>
                  <th className="text-center p-4 font-semibold text-primary">
                    Taha eCommerce
                  </th>
                  <th className="text-center p-4 font-semibold text-muted-foreground">
                    Traditional Platforms
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    feature: "Setup Time",
                    taha: "24 hours",
                    traditional: "2-4 weeks",
                  },
                  {
                    feature: "Monthly Fees",
                    taha: "None",
                    traditional: "$29-299/month",
                  },
                  {
                    feature: "Product Management",
                    taha: "Admin Managed",
                    traditional: "Self-managed",
                  },
                  {
                    feature: "Payment Processing",
                    taha: "Built-in Wallet",
                    traditional: "Third-party",
                  },
                  {
                    feature: "Customer Support",
                    taha: "24/7 Included",
                    traditional: "Extra cost",
                  },
                  {
                    feature: "Technical Setup",
                    taha: "Zero",
                    traditional: "Complex",
                  },
                  {
                    feature: "Commission Rate",
                    taha: "10%",
                    traditional: "2.9% + 30¢",
                  },
                  {
                    feature: "Analytics",
                    taha: "Included",
                    traditional: "Basic only",
                  },
                ].map((row, index) => (
                  <tr key={index} className="border-b border-border/50">
                    <td className="p-4 font-medium text-foreground">
                      {row.feature}
                    </td>
                    <td className="p-4 text-center">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-success/20 text-success">
                        <Check className="w-4 h-4 mr-1" />
                        {row.taha}
                      </span>
                    </td>
                    <td className="p-4 text-center text-muted-foreground">
                      {row.traditional}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Latest Insights & Tips
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Stay updated with the latest eCommerce trends and seller success
              stories
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "10 Proven Strategies to Boost Your Sales",
                excerpt:
                  "Discover the most effective techniques that successful sellers use to increase their revenue and grow their customer base.",
                category: "Sales Tips",
                readTime: "5 min read",
                image: "📈",
              },
              {
                title: "The Future of eCommerce: What's Next?",
                excerpt:
                  "Explore emerging trends and technologies that will shape the future of online selling and how to prepare for them.",
                category: "Industry Trends",
                readTime: "8 min read",
                image: "🚀",
              },
              {
                title: "Building Customer Trust: A Complete Guide",
                excerpt:
                  "Learn how to build lasting relationships with your customers and create a loyal following for your business.",
                category: "Customer Success",
                readTime: "6 min read",
                image: "🤝",
              },
            ].map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
                className="card p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group"
              >
                <div className="text-4xl mb-4">{post.image}</div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {post.readTime}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {post.excerpt}
                </p>
                <div className="flex items-center text-primary group-hover:text-primary/80 transition-colors">
                  <span className="text-sm font-medium">Read More</span>
                  <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Get in Touch
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Have questions? Our team is here to help you succeed
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3 className="text-2xl font-bold mb-6 text-foreground">
                Contact Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">
                    support@tahaecommerce.com
                  </span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">
                    +1 (555) 123-4567
                  </span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-primary mr-3" />
                  <span className="text-muted-foreground">
                    123 Commerce St, Business City, BC 12345
                  </span>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="text-lg font-semibold mb-4 text-foreground">
                  Business Hours
                </h4>
                <div className="space-y-2 text-muted-foreground">
                  <p>Monday - Friday: 9:00 AM - 6:00 PM EST</p>
                  <p>Saturday: 10:00 AM - 4:00 PM EST</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="card p-8"
            >
              <h3 className="text-2xl font-bold mb-6 text-foreground">
                Send us a Message
              </h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">
                    Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-all"
                >
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Role Selection */}
      <section className="py-20 bg-gradient-to-r from-secondary/5 to-primary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Choose Your Role
            </h2>
            <p className="text-lg text-muted-foreground">
              Select your role to access the appropriate dashboard and start
              managing your business
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Admin Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="group"
            >
              <Link href="/auth/signin?role=admin">
                <div className="card p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border-2 border-transparent hover:border-primary/20">
                  <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mb-6">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">
                    Admin Dashboard
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Manage products, verify sellers, process orders, and control
                    the entire platform with powerful admin tools
                  </p>
                  <div className="flex items-center text-primary group-hover:text-primary/80 transition-colors">
                    <span className="mr-2 font-medium">Access Admin Panel</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Seller Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="group"
            >
              <Link href="/auth/signin?role=seller">
                <div className="card p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border-2 border-transparent hover:border-primary/20">
                  <div className="w-16 h-16 gradient-success rounded-full flex items-center justify-center mb-6">
                    <ShoppingBag className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">
                    Seller Dashboard
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Pick products, manage orders, track earnings, and grow your
                    business with our comprehensive seller tools
                  </p>
                  <div className="flex items-center text-primary group-hover:text-primary/80 transition-colors">
                    <span className="mr-2 font-medium">
                      Access Seller Panel
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-sidebar text-foreground py-16 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center md:text-left"
            >
              <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto md:mx-0 mb-6">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Taha eCommerce</h3>
              <p className="text-muted-foreground">
                Empowering sellers with secure, admin-managed eCommerce
                solutions
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link
                    href="/auth/signin?role=seller"
                    className="hover:text-foreground transition-colors"
                  >
                    Seller Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    href="/auth/signin?role=admin"
                    className="hover:text-foreground transition-colors"
                  >
                    Admin Panel
                  </Link>
                </li>
                <li>
                  <Link
                    href="/store"
                    className="hover:text-foreground transition-colors"
                  >
                    Store
                  </Link>
                </li>
                <li>
                  <Link
                    href="/track-order"
                    className="hover:text-foreground transition-colors"
                  >
                    Track Order
                  </Link>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Help Center
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Documentation
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    API Reference
                  </a>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Careers
                  </a>
                </li>
              </ul>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="text-center pt-8 border-t border-border"
          >
            <p className="text-muted-foreground">
              © 2024 Taha eCommerce Platform. All rights reserved. Made with{" "}
              <Heart className="w-4 h-4 inline text-red-500" /> for sellers
              worldwide.
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}

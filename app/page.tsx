"use client";

import { motion } from "framer-motion";
import {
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
  Mail,
  Phone,
  MapPin,
  Handshake,
  Target,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-secondary/20"></div>
        <div className="relative container-responsive py-12 sm:py-16 lg:py-20">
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
              className="w-16 h-16 sm:w-20 sm:h-20 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6"
            >
              <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </motion.div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 sm:mb-6">
              Essbyebay Store
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-8 px-4">
              The ultimate admin-managed Essbyebay Store platform where sellers
              focus on what they do best - growing their business
            </p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center px-4"
            >
              <Link href="/auth/signin" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition-all transform hover:scale-105 shadow-lg">
                  Start Selling Today
                </button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </header>

      {/* Statistics Section */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="container-responsive">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
          >
            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Users className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-1 sm:mb-2">
                500+
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Active Sellers
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 gradient-success rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Package className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-1 sm:mb-2">
                10K+
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Products Sold
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 gradient-warning rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <DollarSign className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-1 sm:mb-2">
                $2M+
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Total Revenue
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 gradient-secondary rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Star className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-1 sm:mb-2">
                4.9/5
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Satisfaction Rate
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container-responsive">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 sm:mb-6">
              Why Choose Essbyebay Store?
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto px-4">
              Our platform combines the best of both worlds - powerful admin
              management with seller-focused tools for maximum success
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16"
          >
            <motion.div
              className="card p-6 sm:p-8 text-center hover:shadow-xl transition-all duration-300"
              whileHover={{ y: -5 }}
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-foreground">
                Admin Managed
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Centralized product management and order processing with full
                control over the platform
              </p>
            </motion.div>
            <motion.div
              className="card p-6 sm:p-8 text-center hover:shadow-xl transition-all duration-300"
              whileHover={{ y: -5 }}
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 gradient-success rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <Users className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-foreground">
                Seller Focused
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Sellers pick products and earn commissions while we handle the
                technical details
              </p>
            </motion.div>
            <motion.div
              className="card p-6 sm:p-8 text-center hover:shadow-xl transition-all duration-300"
              whileHover={{ y: -5 }}
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-foreground">
                Secure Payments
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Built-in wallet system with secure transactions and real-time
                tracking
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-secondary/5 to-primary/5">
        <div className="container-responsive">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 sm:mb-6">
              How It Works
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto px-4">
              Simple, efficient, and profitable - our 3-step process makes
              selling easy
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 relative">
                <span className="text-xl sm:text-2xl font-bold text-white">
                  1
                </span>
                <div className="absolute -right-2 sm:-right-4 top-1/2 transform -translate-y-1/2 w-4 sm:w-8 h-0.5 bg-primary hidden md:block"></div>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-foreground">
                Sign Up & Verify
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground">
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
              <div className="w-16 h-16 sm:w-20 sm:h-20 gradient-success rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 relative">
                <span className="text-xl sm:text-2xl font-bold text-white">
                  2
                </span>
                <div className="absolute -right-2 sm:-right-4 top-1/2 transform -translate-y-1/2 w-4 sm:w-8 h-0.5 bg-success hidden md:block"></div>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-foreground">
                Pick Products
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground">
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
              <div className="w-16 h-16 sm:w-20 sm:h-20 gradient-secondary rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <span className="text-xl sm:text-2xl font-bold text-white">
                  3
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4 text-foreground">
                Start Earning
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Begin selling products and earn commissions on every successful
                sale
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container-responsive">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 sm:mb-6">
              Powerful Features
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto px-4">
              Everything you need to succeed in online selling
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              {
                icon: Zap,
                title: "Lightning Fast",
                description:
                  "Optimized performance for the best user experience",
                color: "gradient-warning",
              },
              {
                icon: Lock,
                title: "Secure & Safe",
                description: "Bank-level security for all transactions",
                color: "gradient-success",
              },
              {
                icon: BarChart3,
                title: "Analytics",
                description: "Comprehensive insights and reporting",
                color: "gradient-primary",
              },
              {
                icon: Headphones,
                title: "24/7 Support",
                description: "Round-the-clock customer support",
                color: "gradient-secondary",
              },
              {
                icon: Globe,
                title: "Global Reach",
                description: "Sell to customers worldwide",
                color: "gradient-primary",
              },
              {
                icon: Award,
                title: "Quality Assured",
                description: "Curated products from verified suppliers",
                color: "gradient-success",
              },
              {
                icon: Rocket,
                title: "Easy Setup",
                description: "Get started in minutes, not days",
                color: "gradient-warning",
              },
              {
                icon: Heart,
                title: "Customer Love",
                description: "Built with customer satisfaction in mind",
                color: "gradient-danger",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 * index }}
                className="card p-6 text-center hover:shadow-lg transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center mx-auto mb-4`}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Branding & Collaborations Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="container-responsive">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 sm:mb-6">
              Trusted by Leading Brands
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto px-4">
              We partner with world-class brands and suppliers to bring you the
              best products
            </p>
          </motion.div>

          {/* Brand Logos */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-6 mb-12"
          >
            {[
              {
                name: "Nike",
                logo: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Nike_Logo.svg",
                bgColor: "bg-white",
                borderColor: "border-gray-200",
              },
              {
                name: "Apple",
                logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
                bgColor: "bg-white",
                borderColor: "border-gray-200",
              },
              {
                name: "Samsung",
                logo: "https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg",
                bgColor: "bg-white",
                borderColor: "border-gray-200",
              },
              {
                name: "Adidas",
                logo: "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg",
                bgColor: "bg-white",
                borderColor: "border-gray-200",
              },
              {
                name: "Sony",
                logo: "https://upload.wikimedia.org/wikipedia/commons/2/29/Sony_logo.svg",
                bgColor: "bg-white",
                borderColor: "border-gray-200",
              },
              {
                name: "Google",
                logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
                bgColor: "bg-white",
                borderColor: "border-gray-200",
              },
              {
                name: "Microsoft",
                logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
                bgColor: "bg-white",
                borderColor: "border-gray-200",
              },
              {
                name: "Amazon",
                logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
                bgColor: "bg-white",
                borderColor: "border-gray-200",
              },
              {
                name: "Coca-Cola",
                logo: "https://upload.wikimedia.org/wikipedia/commons/c/ce/Coca-Cola_logo.svg",
                bgColor: "bg-white",
                borderColor: "border-gray-200",
              },
              {
                name: "McDonald's",
                logo: "https://upload.wikimedia.org/wikipedia/commons/3/36/McDonald%27s_Golden_Arches.svg",
                bgColor: "bg-white",
                borderColor: "border-gray-200",
              },
              {
                name: "Starbucks",
                logo: "https://upload.wikimedia.org/wikipedia/en/d/d3/Starbucks_Corporation_Logo_2011.svg",
                bgColor: "bg-white",
                borderColor: "border-gray-200",
              },
              {
                name: "Tesla",
                logo: "https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_logo.png",
                bgColor: "bg-white",
                borderColor: "border-gray-200",
              },
            ].map((brand, index) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="flex items-center justify-center"
              >
                <div
                  className={`w-20 h-16 sm:w-24 sm:h-20 ${brand.bgColor} ${brand.borderColor} border-2 rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 p-2`}
                >
                  <img
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    className="w-full h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Collaboration Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <div className="text-center">
              <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <Handshake className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-foreground">
                Direct Partnerships
              </h3>
              <p className="text-muted-foreground">
                Direct relationships with manufacturers and authorized
                distributors
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 gradient-success rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-foreground">
                Quality Assurance
              </h3>
              <p className="text-muted-foreground">
                All products are verified and quality-tested before listing
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 gradient-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-foreground">
                Authentic Products
              </h3>
              <p className="text-muted-foreground">
                Guaranteed authentic products with manufacturer warranties
              </p>
            </div>
          </motion.div>

          {/* Testimonials Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-16"
          >
            <h3 className="text-2xl font-bold text-foreground text-center mb-8">
              What Our Partners Say
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "Sarah Johnson",
                  role: "Senior Brand Manager",
                  company: "Nike",
                  image:
                    "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
                  quote:
                    "Essbyebay Store has revolutionized how we reach our customers. Their platform is seamless and the results speak for themselves.",
                },
                {
                  name: "Michael Chen",
                  role: "E-commerce Director",
                  company: "Apple",
                  image:
                    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
                  quote:
                    "The quality of service and attention to detail is outstanding. Our partnership with Essbyebay Store has exceeded all expectations.",
                },
                {
                  name: "Emily Rodriguez",
                  role: "Marketing Manager",
                  company: "Samsung",
                  image:
                    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
                  quote:
                    "Working with Essbyebay Store has been a game-changer for our brand. The platform's capabilities are truly impressive.",
                },
              ].map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center mb-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover mr-4"
                    />
                    <div>
                      <h4 className="font-semibold text-foreground">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                      <p className="text-xs text-primary font-medium">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                  <p className="text-muted-foreground italic">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="container-responsive">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 sm:mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 sm:mb-12 px-4">
              Join thousands of successful sellers who trust Essbyebay Store to
              grow their business
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signin" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center">
                  Get Started Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
              </Link>
              {/* <Link href="/store" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto px-8 py-4 bg-secondary text-white rounded-xl font-semibold hover:bg-secondary/90 transition-all transform hover:scale-105 shadow-lg">
                  Browse Store
                </button>
              </Link> */}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-12 bg-card border-t border-border">
        <div className="container-responsive">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start mb-4">
                <Sparkles className="w-6 h-6 text-primary mr-2" />
                <span className="text-xl font-bold text-foreground">
                  Essbyebay Store
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Empowering sellers with the best Essbyebay Store platform
              </p>
            </div>

            <div className="text-center md:text-left">
              <h3 className="font-semibold text-foreground mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/store"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Store
                  </Link>
                </li>
                <li>
                  <Link
                    href="/auth/signin"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Become a Seller
                  </Link>
                </li>
                <li>
                  <Link
                    href="/track-order"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Track Order
                  </Link>
                </li>
              </ul>
            </div>

            <div className="text-center md:text-left">
              <h3 className="font-semibold text-foreground mb-4">Support</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/auth/signin"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Seller Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    href="/store"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Customer Support
                  </Link>
                </li>
                <li>
                  <Link
                    href="/store"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Help Center
                  </Link>
                </li>
              </ul>
            </div>

            <div className="text-center md:text-left">
              <h3 className="font-semibold text-foreground mb-4">Contact</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center justify-center md:justify-start">
                  <Mail className="w-4 h-4 mr-2" />
                  <span>support@essbyebay.com</span>
                </div>
                <div className="flex items-center justify-center md:justify-start">
                  <Phone className="w-4 h-4 mr-2" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center justify-center md:justify-start">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>Global Platform</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-sm text-muted-foreground">
              © 2024 Essbyebay Store. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

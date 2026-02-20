import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Brain,
  Eye,
  Shield,
  TrendingUp,
  CheckCircle,
  Users,
  Target,
  Globe,
  Award,
  Activity,
  Rocket,
  ArrowRight,
  Trophy
} from "lucide-react";

const FeaturesPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Assessment",
      description: "Advanced computer vision algorithms analyze athletic performance with 95% accuracy",
      details: "Our patent-pending AI technology processes movement patterns in real-time, providing objective performance metrics that eliminate human bias."
    },
    {
      icon: Eye,
      title: "Real-time Video Analysis",
      description: "Instant performance feedback and detailed movement analysis",
      details: "Get immediate insights into athletic performance with our cutting-edge motion capture technology that works from any smart device."
    },
    {
      icon: Activity,
      title: "Biomechanical Tracking",
      description: "Detailed movement metrics and biomechanical analysis",
      details: "Track every aspect of athletic movement with precise biomechanical measurements powered by AI."
    },
    {
      icon: TrendingUp,
      title: "Performance Tracking",
      description: "Comprehensive analytics and progress monitoring over time",
      details: "Track athlete development with detailed performance metrics, trend analysis, and benchmarking against national standards."
    },
    {
      icon: Trophy,
      title: "Talent Identification",
      description: "Identify and nurture sporting talent across the nation",
      details: "Systematic approach to discover hidden talent and support athlete development programs."
    },
    {
      icon: Shield,
      title: "Secure & Compliant",
      description: "Government-grade security with complete data privacy protection",
      details: "Built to meet the highest security standards with end-to-end encryption and full GDPR compliance."
    }
  ];

  const benefits = [
    {
      icon: Users,
      title: "For Coaches",
      points: [
        "Objective performance metrics",
        "Training program optimization",
        "Athlete comparison and benchmarking",
        "Detailed progress reports"
      ]
    },
    {
      icon: Target,
      title: "For Administrators",
      points: [
        "Centralized talent database",
        "Real-time performance analytics",
        "Program management tools",
        "Comprehensive reporting"
      ]
    },
    {
      icon: Award,
      title: "For Athletes",
      points: [
        "Personalized feedback",
        "Performance insights",
        "Development tracking",
        "Achievement recognition"
      ]
    }
  ];

  const stats = [
    { number: "50,000+", label: "Athletes Assessed", icon: Users },
    { number: "95%", label: "AI Accuracy", icon: Target },
    { number: "28", label: "States Covered", icon: Globe },
    { number: "12", label: "Sports Disciplines", icon: Trophy }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigate("/")}>
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-blue-600">
                <span className="text-white font-bold">N</span>
              </div>
              <span className="text-xl font-bold text-gray-900">NSTA</span>
            </div>
            <button
              onClick={() => navigate("/login")}
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-100">
              Features & Capabilities
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Revolutionizing Talent Assessment
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              NSTA combines cutting-edge AI technology with sports science expertise to identify and develop athletic talent across India
            </p>
            <Button
              onClick={() => navigate("/login")}
              className="bg-blue-600 hover:bg-blue-700 text-white h-12 px-8"
            >
              Get Started <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="border-0 bg-gradient-to-br from-blue-50 to-white">
                  <CardContent className="pt-6 text-center">
                    <Icon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-gray-900 mb-1">{stat.number}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Features Grid */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              Powerful Features
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                    <CardHeader>
                      <Icon className="w-8 h-8 text-blue-600 mb-3" />
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                      <CardDescription>{feature.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600">{feature.details}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Benefits Section */}
          <div className="mb-20 bg-gradient-to-br from-blue-50 to-orange-50 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              Benefits by Role
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <Card key={index} className="border-0 bg-white">
                    <CardHeader>
                      <Icon className="w-8 h-8 text-orange-600 mb-3" />
                      <CardTitle className="text-xl">{benefit.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {benefit.points.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Technology Stack */}
          <div className="mb-20 bg-gray-50 rounded-2xl p-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Powered by Advanced Technology
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Built on a foundation of cutting-edge AI, cloud infrastructure, and sports science research
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <Brain className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">AI & Machine Learning</h3>
                <p className="text-sm text-gray-600">Advanced algorithms for accurate assessment</p>
              </div>
              <div>
                <Rocket className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Cloud Infrastructure</h3>
                <p className="text-sm text-gray-600">Scalable and reliable platform</p>
              </div>
              <div>
                <Shield className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Security & Compliance</h3>
                <p className="text-sm text-gray-600">Government-grade protection</p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-12 text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-lg mb-8 opacity-90">
              Join thousands of coaches, administrators, and athletes using NSTA
            </p>
            <Button
              onClick={() => navigate("/login")}
              className="bg-white text-blue-600 hover:bg-gray-100 h-12 px-8 font-semibold"
            >
              Login to Portal <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">NSTA</h3>
              <p className="text-gray-400 text-sm">
                National Sports Talent Assessment Program by Sports Authority of India
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white">Features</a></li>
                <li><a href="#" className="hover:text-white">Security</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white">Privacy</a></li>
                <li><a href="#" className="hover:text-white">Terms</a></li>
                <li><a href="#" className="hover:text-white">Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>© 2024 Sports Authority of India. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default FeaturesPage;

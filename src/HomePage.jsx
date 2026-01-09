import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Heart,
  Brain,
  Shield,
  Users,
  Sparkles,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

function LandingPage() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Insights",
      description:
        "Advanced algorithms understand your emotional patterns and provide personalized support",
    },
    {
      icon: Shield,
      title: "100% Private & Secure",
      description:
        "Your conversations are encrypted and confidential. Your mental health journey is yours alone",
    },
    {
      icon: Heart,
      title: "24/7 Compassionate Care",
      description:
        "Always available when you need support. No appointments, no waiting, just instant care",
    },
    {
      icon: Users,
      title: "Professional Guidance",
      description:
        "Connect with licensed therapists and counselors whenever you need human support",
    },
  ];

  const stats = [
    { number: "50K+", label: "Lives Touched" },
    { number: "98%", label: "Satisfaction Rate" },
    { number: "24/7", label: "Always Available" },
    { number: "100%", label: "Confidential" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled ? "bg-white/90 backdrop-blur-lg shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 animate-fade-in">
              <div className="relative">
                <Heart className="w-8 h-8 text-teal-600 fill-teal-600 animate-pulse" />
                <Sparkles className="w-4 h-4 text-teal-400 absolute -top-1 -right-1 animate-bounce" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                Mansaathi AI
              </span>
            </div>

            <div className="flex items-center space-x-4">
              <button
                className="px-6 py-2 text-slate-700 hover:text-teal-600 font-medium transition-colors duration-300 hover:scale-105 transform"
                onClick={() => navigate("/home")}
              >
                Home
              </button>
              <button className="px-6 py-2 bg-gradient-to-r from-teal-600 to-blue-600 text-white rounded-full font-medium hover:shadow-xl hover:scale-105 transform transition-all duration-300">
                Login
              </button>
            </div>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-slide-in-left">
              <div className="inline-block">
                <span className="px-4 py-2 bg-teal-100 text-teal-700 rounded-full text-sm font-medium animate-bounce">
                  Your Mental Wellness Companion
                </span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-tight">
                Find Peace in
                <span className="block bg-gradient-to-r from-teal-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent animate-gradient">
                  Every Conversation
                </span>
              </h1>

              <p className="text-xl text-slate-600 leading-relaxed">
                Mansaathi AI combines cutting-edge artificial intelligence with
                deep empathy to provide mental health support that's always
                there when you need it most.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="group px-8 py-4 bg-gradient-to-r from-teal-600 to-blue-600 text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:scale-105 transform transition-all duration-300 flex items-center justify-center">
                  Start Your Journey
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </button>
                <button className="px-8 py-4 bg-white text-slate-700 rounded-full font-semibold text-lg hover:shadow-xl hover:scale-105 transform transition-all duration-300 border-2 border-slate-200">
                  Learn More
                </button>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 border-4 border-white animate-float"
                      style={{ animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>
                <div>
                  <p className="text-sm text-slate-600">Trusted by thousands</p>
                  <div className="flex text-yellow-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star}>★</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="relative animate-slide-in-right">
              <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-blue-500 rounded-3xl blur-3xl opacity-20 animate-pulse" />
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 space-y-6">
                <div
                  className="flex items-center space-x-4 animate-slide-up"
                  style={{ animationDelay: "0.2s" }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-teal-600 rounded-2xl flex items-center justify-center">
                    <MessageCircle className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="h-4 bg-slate-200 rounded-full w-3/4 mb-2" />
                    <div className="h-3 bg-slate-100 rounded-full w-1/2" />
                  </div>
                </div>

                <div
                  className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-2xl p-6 animate-slide-up"
                  style={{ animationDelay: "0.4s" }}
                >
                  <p className="text-slate-700 leading-relaxed">
                    "I'm here to listen and support you. How are you feeling
                    today?"
                  </p>
                </div>

                <div
                  className="flex justify-end animate-slide-up"
                  style={{ animationDelay: "0.6s" }}
                >
                  <div className="bg-gradient-to-r from-teal-600 to-blue-600 text-white rounded-2xl px-6 py-3 max-w-xs">
                    <p>I've been feeling a bit overwhelmed lately...</p>
                  </div>
                </div>

                <div
                  className="flex space-x-2 animate-slide-up"
                  style={{ animationDelay: "0.8s" }}
                >
                  <div
                    className="w-3 h-3 bg-teal-500 rounded-full animate-bounce"
                    style={{ animationDelay: "0s" }}
                  />
                  <div
                    className="w-3 h-3 bg-teal-500 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  />
                  <div
                    className="w-3 h-3 bg-teal-500 rounded-full animate-bounce"
                    style={{ animationDelay: "0.4s" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-slate-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Why Choose Mansaathi AI?
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Experience mental wellness support that's intelligent,
              compassionate, and always available
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer animate-slide-up ${
                  activeFeature === index
                    ? "ring-4 ring-teal-400 scale-105"
                    : ""
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onMouseEnter={() => setActiveFeature(index)}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-teal-400 to-blue-500 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-500" />

                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-100 to-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                    <feature.icon className="w-8 h-8 text-teal-600" />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {feature.title}
                  </h3>

                  <p className="text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-600 to-blue-600 opacity-95" />
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl opacity-10 animate-float" />
          <div
            className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl opacity-10 animate-float"
            style={{ animationDelay: "1s" }}
          />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 animate-fade-in">
            Ready to Start Your Healing Journey?
          </h2>
          <p
            className="text-xl text-white/90 mb-8 animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            Join thousands who have found comfort, support, and guidance with
            Mansaathi AI
          </p>
          <button
            className="px-12 py-5 bg-white text-teal-600 rounded-full font-bold text-lg hover:shadow-2xl hover:scale-110 transform transition-all duration-300 animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            Get Started for Free
          </button>
        </div>
      </section>

      <footer className="bg-slate-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Heart className="w-6 h-6 text-teal-400 fill-teal-400" />
            <span className="text-xl font-bold">Mansaathi AI</span>
          </div>
          <p className="text-slate-400 mb-4">
            Your trusted companion for mental wellness
          </p>
          <p className="text-slate-500 text-sm">
            © 2024 Mansaathi AI. All rights reserved. | Mental health support is
            not a substitute for professional care.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;

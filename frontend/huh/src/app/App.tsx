"use client"

import { useState } from 'react'
import { Link } from "react-router-dom";
import { Button } from '@/components/ui/button'
import { ArrowRight, TrendingUp, BarChart3, Zap } from 'lucide-react'

export default function LandingPage() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg">CryptoDeviate</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition">Features</a>
            <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition">How It Works</a>
          </div>
          <Link to="/deviation">
            <Button className="gap-2">
              Launch App
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center">
        <div className="mb-6 inline-block">
          <div className="px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <span className="text-sm font-medium text-primary">Track Crypto Movements in Real-Time</span>
          </div>
        </div>
        
        <h1 className="text-balance text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Monitor Cryptocurrency
          <span className="block gradient-text">Deviations with Precision</span>
        </h1>
        
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 text-balance">
          Get real-time insights into how cryptocurrencies deviate from their expected values. Updated every 2 hours with advanced analytics and visual charts.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link to="/deviation">
            <Button 
              size="lg" 
              className="gap-2 w-full sm:w-auto"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              Start Tracking
              <ArrowRight className={`w-4 h-4 transition-transform ${isHovered ? 'translate-x-1' : ''}`} />
            </Button>
          </Link>
          <Button size="lg" variant="outline" className="w-full sm:w-auto">
            View Documentation
          </Button>
        </div>

        {/* Feature Preview */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-3xl -z-10"></div>
          <div className="bg-card border border-border rounded-2xl p-8 md:p-12 backdrop-blur-sm">
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Interactive deviation charts await you</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Why CryptoDeviate?</h2>
          <p className="text-muted-foreground text-lg">Everything you need to understand crypto market movements</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: TrendingUp,
              title: 'Real-Time Deviations',
              description: 'Track how cryptocurrencies deviate from their expected values every 2 hours with precision analytics.'
            },
            {
              icon: BarChart3,
              title: 'Advanced Charts',
              description: 'Visualize complex deviation patterns with interactive, responsive charts and detailed data analysis.'
            },
            {
              icon: Zap,
              title: 'Instant Updates',
              description: 'Get instant notifications and live data feeds to stay ahead of market movements and opportunities.'
            }
          ].map((feature, idx) => (
            <div key={idx} className="bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:border-primary/50 transition-all duration-300">
              <feature.icon className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">How It Works</h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {[
            { step: '01', title: 'Connect', desc: 'Link your portfolio and select cryptocurrencies' },
            { step: '02', title: 'Analyze', desc: 'System calculates deviations every 2 hours' },
            { step: '03', title: 'Visualize', desc: 'View beautiful, interactive deviation charts' },
            { step: '04', title: 'Decide', desc: 'Make informed trading decisions with insights' }
          ].map((item, idx) => (
            <div key={idx} className="relative">
              <div className="text-4xl font-bold text-primary/20 mb-2">{item.step}</div>
              <h3 className="text-lg font-bold mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
              {idx < 3 && <div className="hidden md:block absolute -right-4 top-6 text-2xl text-border">→</div>}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-12 md:p-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Track Deviations?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
            Start monitoring cryptocurrency deviations in real-time and get ahead of market movements.
          </p>
          <Link to="/deviation">
            <Button size="lg" className="gap-2">
              Launch Tracker Now
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-card/50 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-bold">CryptoDeviate</span>
            </div>
            <p className="text-sm text-muted-foreground">Real-time cryptocurrency deviation tracking</p>
          </div>
        </div>
      </footer>
    </main>
  )
}

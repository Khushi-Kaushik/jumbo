"use client"

import { useEffect, useState } from 'react'
import { Link } from "react-router-dom";
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, RefreshCw } from 'lucide-react'
import CryptoDeviationChart from '@/components/crypto-deviation-chart'
import DeviationGrid from '@/components/deviation-grid'

export default function DeviationPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [selectedCrypto, setSelectedCrypto] = useState('bitcoin')

  useEffect(() => {
    setIsLoading(false)
  }, [])

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link to="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>
          <h1 className="font-bold text-lg">Deviation Tracker</h1>
          <Button variant="outline" size="sm" className="gap-2">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Title Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Cryptocurrency Deviation Analysis</h2>
          <p className="text-muted-foreground">Track 2-hour deviations for major cryptocurrencies</p>
        </div>

        {/* Grid Section */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <CryptoDeviationChart selectedCrypto={selectedCrypto} isLoading={isLoading} />
          </div>
          <div className="flex flex-col gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Select Cryptocurrency</CardTitle>
                <CardDescription>Choose which crypto to analyze</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {[
                  { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC' },
                  { id: 'ethereum', name: 'Ethereum', symbol: 'ETH' },
                  { id: 'cardano', name: 'Cardano', symbol: 'ADA' },
                  { id: 'solana', name: 'Solana', symbol: 'SOL' },
                  { id: 'ripple', name: 'Ripple', symbol: 'XRP' },
                ].map((crypto) => (
                  <button
                    key={crypto.id}
                    onClick={() => setSelectedCrypto(crypto.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                      selectedCrypto === crypto.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted hover:bg-muted/80'
                    }`}
                  >
                    <div className="font-semibold">{crypto.name}</div>
                    <div className="text-xs opacity-75">{crypto.symbol}</div>
                  </button>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Update Frequency</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-muted-foreground">
                  <p className="mb-2">Data refreshes every <span className="font-bold text-primary">2 hours</span></p>
                  <p className="text-xs">Last update: Just now</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Deviation Grid */}
        <div>
          <h3 className="text-2xl font-bold mb-4">All Cryptocurrencies</h3>
          <DeviationGrid />
        </div>
      </div>
    </main>
  )
}

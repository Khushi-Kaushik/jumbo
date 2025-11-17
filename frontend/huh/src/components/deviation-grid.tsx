"use client"

import { Card, CardContent } from '@/components/ui/card'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface CryptoItem {
  name: string
  symbol: string
  price: number
  deviation: number
  change24h: number
}

export default function DeviationGrid() {
  const cryptos: CryptoItem[] = [
    { name: 'Bitcoin', symbol: 'BTC', price: 48100, deviation: 11.4, change24h: 5.2 },
    { name: 'Ethereum', symbol: 'ETH', price: 2620, deviation: 14.9, change24h: 3.8 },
    { name: 'Cardano', symbol: 'ADA', price: 1.35, deviation: 28.6, change24h: 2.1 },
    { name: 'Solana', symbol: 'SOL', price: 275, deviation: 41.0, change24h: 8.5 },
    { name: 'Ripple', symbol: 'XRP', price: 3.92, deviation: 37.5, change24h: 6.3 },
    { name: 'Polkadot', symbol: 'DOT', price: 12.45, deviation: 19.2, change24h: 4.2 },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {cryptos.map((crypto) => (
        <Card key={crypto.symbol} className="hover:border-primary/50 transition-all cursor-pointer">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-bold text-lg">{crypto.name}</h3>
                <p className="text-sm text-muted-foreground">{crypto.symbol}</p>
              </div>
              <div className={`p-2 rounded-lg ${crypto.change24h > 0 ? 'bg-accent/10' : 'bg-destructive/10'}`}>
                {crypto.change24h > 0 ? (
                  <TrendingUp className="w-5 h-5 text-accent" />
                ) : (
                  <TrendingDown className="w-5 h-5 text-destructive" />
                )}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Current Price</p>
                <p className="text-xl font-bold">${crypto.price.toLocaleString()}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Deviation</p>
                  <p className="text-lg font-bold text-primary">+{crypto.deviation.toFixed(1)}%</p>
                </div>
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">24h Change</p>
                  <p className={`text-lg font-bold ${crypto.change24h > 0 ? 'text-accent' : 'text-destructive'}`}>
                    {crypto.change24h > 0 ? '+' : ''}{crypto.change24h.toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

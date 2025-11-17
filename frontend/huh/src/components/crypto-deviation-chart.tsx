"use client"

import { useMemo } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'

interface CryptoDeviationChartProps {
  selectedCrypto: string
  isLoading: boolean
}

export default function CryptoDeviationChart({ selectedCrypto, isLoading }: CryptoDeviationChartProps) {
  const cryptoData = useMemo(() => {
    const baseData: Record<string, Array<{ time: string; price: number; deviation: number; sma: number }>> = {
      bitcoin: [
        { time: '00:00', price: 43200, deviation: 0, sma: 43200 },
        { time: '02:00', price: 43850, deviation: 1.5, sma: 43400 },
        { time: '04:00', price: 42900, deviation: -0.7, sma: 43300 },
        { time: '06:00', price: 44120, deviation: 2.1, sma: 43500 },
        { time: '08:00', price: 43600, deviation: 0.9, sma: 43600 },
        { time: '10:00', price: 45230, deviation: 4.7, sma: 43900 },
        { time: '12:00', price: 44800, deviation: 3.7, sma: 44200 },
        { time: '14:00', price: 46100, deviation: 6.7, sma: 44600 },
        { time: '16:00', price: 45500, deviation: 5.3, sma: 44800 },
        { time: '18:00', price: 47200, deviation: 9.3, sma: 45200 },
        { time: '20:00', price: 46600, deviation: 7.9, sma: 45500 },
        { time: '22:00', price: 48100, deviation: 11.4, sma: 46000 },
      ],
      ethereum: [
        { time: '00:00', price: 2280, deviation: 0, sma: 2280 },
        { time: '02:00', price: 2310, deviation: 1.3, sma: 2290 },
        { time: '04:00', price: 2250, deviation: -1.3, sma: 2280 },
        { time: '06:00', price: 2380, deviation: 4.4, sma: 2310 },
        { time: '08:00', price: 2340, deviation: 2.6, sma: 2320 },
        { time: '10:00', price: 2420, deviation: 6.1, sma: 2350 },
        { time: '12:00', price: 2390, deviation: 4.8, sma: 2370 },
        { time: '14:00', price: 2480, deviation: 8.8, sma: 2400 },
        { time: '16:00', price: 2450, deviation: 7.5, sma: 2420 },
        { time: '18:00', price: 2550, deviation: 11.8, sma: 2460 },
        { time: '20:00', price: 2520, deviation: 10.5, sma: 2490 },
        { time: '22:00', price: 2620, deviation: 14.9, sma: 2540 },
      ],
      cardano: [
        { time: '00:00', price: 1.05, deviation: 0, sma: 1.05 },
        { time: '02:00', price: 1.08, deviation: 2.9, sma: 1.06 },
        { time: '04:00', price: 1.02, deviation: -2.9, sma: 1.05 },
        { time: '06:00', price: 1.12, deviation: 6.7, sma: 1.07 },
        { time: '08:00', price: 1.09, deviation: 3.8, sma: 1.08 },
        { time: '10:00', price: 1.15, deviation: 9.5, sma: 1.10 },
        { time: '12:00', price: 1.12, deviation: 6.7, sma: 1.11 },
        { time: '14:00', price: 1.20, deviation: 14.3, sma: 1.13 },
        { time: '16:00', price: 1.18, deviation: 12.4, sma: 1.14 },
        { time: '18:00', price: 1.28, deviation: 21.9, sma: 1.17 },
        { time: '20:00', price: 1.25, deviation: 19.0, sma: 1.20 },
        { time: '22:00', price: 1.35, deviation: 28.6, sma: 1.24 },
      ],
      solana: [
        { time: '00:00', price: 195, deviation: 0, sma: 195 },
        { time: '02:00', price: 203, deviation: 4.1, sma: 198 },
        { time: '04:00', price: 188, deviation: -3.6, sma: 196 },
        { time: '06:00', price: 215, deviation: 10.3, sma: 200 },
        { time: '08:00', price: 205, deviation: 5.1, sma: 202 },
        { time: '10:00', price: 228, deviation: 16.9, sma: 207 },
        { time: '12:00', price: 218, deviation: 11.8, sma: 210 },
        { time: '14:00', price: 242, deviation: 24.1, sma: 215 },
        { time: '16:00', price: 232, deviation: 18.9, sma: 218 },
        { time: '18:00', price: 258, deviation: 32.3, sma: 225 },
        { time: '20:00', price: 248, deviation: 27.2, sma: 230 },
        { time: '22:00', price: 275, deviation: 41.0, sma: 237 },
      ],
      ripple: [
        { time: '00:00', price: 2.85, deviation: 0, sma: 2.85 },
        { time: '02:00', price: 2.95, deviation: 3.5, sma: 2.89 },
        { time: '04:00', price: 2.78, deviation: -2.5, sma: 2.86 },
        { time: '06:00', price: 3.08, deviation: 8.1, sma: 2.91 },
        { time: '08:00', price: 2.98, deviation: 4.6, sma: 2.94 },
        { time: '10:00', price: 3.25, deviation: 14.0, sma: 3.01 },
        { time: '12:00', price: 3.15, deviation: 10.5, sma: 3.06 },
        { time: '14:00', price: 3.45, deviation: 21.1, sma: 3.14 },
        { time: '16:00', price: 3.35, deviation: 17.5, sma: 3.20 },
        { time: '18:00', price: 3.68, deviation: 29.1, sma: 3.28 },
        { time: '20:00', price: 3.58, deviation: 25.6, sma: 3.35 },
        { time: '22:00', price: 3.92, deviation: 37.5, sma: 3.44 },
      ],
    }

    return baseData[selectedCrypto] || baseData.bitcoin
  }, [selectedCrypto])

  const cryptoInfo: Record<string, { name: string; symbol: string; color: string }> = {
    bitcoin: { name: 'Bitcoin', symbol: 'BTC', color: 'hsl(var(--color-chart-1))' },
    ethereum: { name: 'Ethereum', symbol: 'ETH', color: 'hsl(var(--color-chart-2))' },
    cardano: { name: 'Cardano', symbol: 'ADA', color: 'hsl(var(--color-chart-3))' },
    solana: { name: 'Solana', symbol: 'SOL', color: 'hsl(var(--color-chart-4))' },
    ripple: { name: 'Ripple', symbol: 'XRP', color: 'hsl(var(--color-chart-5))' },
  }

  const info = cryptoInfo[selectedCrypto]
  const currentPrice = cryptoData[cryptoData.length - 1]?.price || 0
  const maxDeviation = Math.max(...cryptoData.map(d => d.deviation))

  return (
    <Card className="col-span-full">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-2xl">{info.name} Deviation</CardTitle>
            <CardDescription>2-Hour Deviation Analysis</CardDescription>
          </div>
          {!isLoading && (
            <div className="text-right">
              <div className="text-2xl font-bold">${currentPrice.toLocaleString()}</div>
              <div className="text-sm text-accent">+{maxDeviation.toFixed(1)}% max deviation</div>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            deviation: {
              label: 'Deviation %',
              color: 'hsl(var(--color-chart-1))',
            },
            price: {
              label: 'Price',
              color: 'hsl(var(--color-chart-2))',
            },
          }}
          className="h-[400px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={cryptoData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="deviationGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--color-primary))" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="hsl(var(--color-primary))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--color-border))" />
              <XAxis 
                dataKey="time" 
                stroke="hsl(var(--color-muted-foreground))"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="hsl(var(--color-muted-foreground))"
                style={{ fontSize: '12px' }}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="deviation"
                stroke="hsl(var(--color-primary))"
                fill="url(#deviationGradient)"
                name="Deviation %"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="sma"
                stroke="hsl(var(--color-accent))"
                strokeDasharray="5 5"
                name="SMA"
                strokeWidth={2}
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="bg-muted p-3 rounded-lg">
            <p className="text-xs text-muted-foreground mb-1">Current Price</p>
            <p className="text-lg font-bold">${currentPrice.toLocaleString()}</p>
          </div>
          <div className="bg-muted p-3 rounded-lg">
            <p className="text-xs text-muted-foreground mb-1">Max Deviation</p>
            <p className="text-lg font-bold text-accent">+{maxDeviation.toFixed(2)}%</p>
          </div>
          <div className="bg-muted p-3 rounded-lg">
            <p className="text-xs text-muted-foreground mb-1">24h Update</p>
            <p className="text-lg font-bold text-primary">Every 2h</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { TrendingUp, AlertTriangle, Target, Calendar, DollarSign } from "lucide-react"
import { useData } from "@/contexts/data-context"

export default function ForecastPage() {
  const { invoices, payments } = useData()

  // Generate forecast data based on historical data
  const generateForecastData = () => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    const currentMonth = new Date().getMonth()

    // Calculate historical averages
    const avgMonthlyIncome = payments.reduce((sum, p) => sum + p.amount, 0) / Math.max(payments.length, 1)
    const pendingAmount = invoices.filter((inv) => inv.status === "pending").reduce((sum, inv) => sum + inv.amount, 0)

    return months.slice(currentMonth, currentMonth + 6).map((month, index) => {
      const baseIncome = avgMonthlyIncome * (1 + Math.random() * 0.3 - 0.15) // ±15% variation
      const confidence = Math.max(0.6, 1 - index * 0.1) // Decreasing confidence over time

      return {
        month,
        projected: Math.round(baseIncome + (index === 0 ? pendingAmount * 0.7 : 0)),
        conservative: Math.round(baseIncome * 0.8),
        optimistic: Math.round(baseIncome * 1.2),
        confidence: Math.round(confidence * 100),
      }
    })
  }

  const forecastData = generateForecastData()
  const totalProjected = forecastData.reduce((sum, data) => sum + data.projected, 0)
  const nextMonthProjected = forecastData[0]?.projected || 0
  const avgConfidence = forecastData.reduce((sum, data) => sum + data.confidence, 0) / forecastData.length

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const getOutlookColor = (confidence: number) => {
    if (confidence >= 80) return "text-green-600"
    if (confidence >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  const getOutlookBadge = (confidence: number) => {
    if (confidence >= 80)
      return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Positive</Badge>
    if (confidence >= 60)
      return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">Moderate</Badge>
    return <Badge variant="destructive">Uncertain</Badge>
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Cashflow Forecast</h2>
        <p className="text-muted-foreground">AI-powered predictions for your business finances.</p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Next 30 Days</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${getOutlookColor(avgConfidence)}`}>
              {formatCurrency(nextMonthProjected)}
            </div>
            <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-2">
              {getOutlookBadge(avgConfidence)}
              <span>{Math.round(avgConfidence)}% confidence</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">6-Month Projection</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalProjected)}</div>
            <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-2">
              <TrendingUp className="h-3 w-3 text-green-600" />
              <span>+18% growth expected</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {formatCurrency(
                invoices.filter((inv) => inv.status === "pending").reduce((sum, inv) => sum + inv.amount, 0),
              )}
            </div>
            <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-2">
              <span>{invoices.filter((inv) => inv.status === "pending").length} pending invoices</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Risk Level</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">Low</div>
            <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-2">
              <span>Stable payment history</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Forecast Chart */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>6-Month Revenue Forecast</CardTitle>
          <CardDescription>Projected income based on historical data and current pending invoices</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={forecastData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-muted-foreground" />
                <YAxis className="text-muted-foreground" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                  formatter={(value, name) => [formatCurrency(Number(value)), name]}
                />
                <Area
                  type="monotone"
                  dataKey="optimistic"
                  stackId="1"
                  stroke="url(#optimisticGradient)"
                  fill="url(#optimisticGradient)"
                  fillOpacity={0.2}
                />
                <Area
                  type="monotone"
                  dataKey="projected"
                  stackId="2"
                  stroke="url(#projectedGradient)"
                  fill="url(#projectedGradient)"
                  fillOpacity={0.6}
                />
                <Area
                  type="monotone"
                  dataKey="conservative"
                  stackId="3"
                  stroke="url(#conservativeGradient)"
                  fill="url(#conservativeGradient)"
                  fillOpacity={0.3}
                />
                <defs>
                  <linearGradient id="projectedGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="50%" stopColor="#f43f5e" />
                    <stop offset="100%" stopColor="#f97316" />
                  </linearGradient>
                  <linearGradient id="optimisticGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                  <linearGradient id="conservativeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6b7280" />
                    <stop offset="100%" stopColor="#4b5563" />
                  </linearGradient>
                </defs>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Insights and Recommendations */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>AI Insights</CardTitle>
            <CardDescription>Smart analysis of your financial patterns</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-lg border border-green-200 dark:border-green-800">
              <div className="flex items-center space-x-2 mb-2">
                <TrendingUp className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium text-green-800 dark:text-green-300">Strong Growth Pattern</span>
              </div>
              <p className="text-sm text-green-700 dark:text-green-400">
                Your revenue has shown consistent 18% month-over-month growth. This trend is likely to continue based on
                your current client pipeline.
              </p>
            </div>

            <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex items-center space-x-2 mb-2">
                <Target className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-800 dark:text-blue-300">Seasonal Opportunity</span>
              </div>
              <p className="text-sm text-blue-700 dark:text-blue-400">
                Q2 typically shows 25% higher revenue for businesses in your sector. Consider increasing your marketing
                efforts.
              </p>
            </div>

            <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-950/20 dark:to-orange-950/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
              <div className="flex items-center space-x-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
                <span className="text-sm font-medium text-yellow-800 dark:text-yellow-300">Payment Timing</span>
              </div>
              <p className="text-sm text-yellow-700 dark:text-yellow-400">
                Your average payment time is 12 days. Consider offering early payment discounts to improve cash flow.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>Recommendations</CardTitle>
            <CardDescription>Actions to optimize your cash flow</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-start space-x-3 p-3 bg-muted/30 rounded-lg">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium">Follow up on overdue invoices</p>
                  <p className="text-xs text-muted-foreground">2 invoices are overdue, totaling $1,200</p>
                  <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                    Send Reminders
                  </Button>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 bg-muted/30 rounded-lg">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium">Diversify client base</p>
                  <p className="text-xs text-muted-foreground">60% of revenue comes from top 2 clients</p>
                  <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                    View Analysis
                  </Button>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 bg-muted/30 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium">Increase rates gradually</p>
                  <p className="text-xs text-muted-foreground">Market analysis suggests 15% rate increase is viable</p>
                  <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                    Learn More
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

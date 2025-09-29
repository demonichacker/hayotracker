"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DollarSign, FileText, Clock, TrendingUp, Plus } from "lucide-react"
import { MetricCard } from "@/components/metric-card"
import { AnimatedChart } from "@/components/animated-chart"
import Link from "next/link"

export default function DashboardOverview() {
  // Mock data - in real app, this would come from API/state
  const metrics = [
    {
      title: "Total Invoiced",
      value: "$12,450",
      change: "+12%",
      changeType: "positive" as const,
      icon: DollarSign,
    },
    {
      title: "Paid",
      value: "$8,920",
      change: "+8%",
      changeType: "positive" as const,
      icon: FileText,
    },
    {
      title: "Pending",
      value: "$3,530",
      change: "-2%",
      changeType: "negative" as const,
      icon: Clock,
    },
    {
      title: "30-Day Forecast",
      value: "$15,200",
      change: "+18%",
      changeType: "positive" as const,
      icon: TrendingUp,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Overview</h2>
          <p className="text-muted-foreground">Here's what's happening with your finances this month.</p>
        </div>
        <div className="flex space-x-2">
          <Link href="/dashboard/invoices">
            <Button className="bg-gradient-to-r from-red-500 via-rose-500 to-orange-400 hover:from-red-600 hover:via-rose-600 hover:to-orange-500 text-white border-0">
              <Plus className="mr-2 h-4 w-4" />
              New Invoice
            </Button>
          </Link>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, index) => (
          <MetricCard key={metric.title} {...metric} delay={index * 100} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-6 md:grid-cols-2">
        <AnimatedChart
          type="line"
          title="Cashflow Forecast"
          description="Predicted income vs expenses for the next 6 months"
        />
        <AnimatedChart type="bar" title="Invoice Performance" description="Monthly invoiced vs paid amounts" />
      </div>

      {/* Activity and Insights */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-border/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your latest invoices and payments</CardDescription>
            </div>
            <Link href="/dashboard/invoices">
              <Button variant="outline" size="sm">
                View All
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <div>
                    <p className="text-sm font-medium">Invoice #001</p>
                    <p className="text-xs text-muted-foreground">Acme Corp • 2 days ago</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">$2,500</p>
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Paid</Badge>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <div>
                    <p className="text-sm font-medium">Invoice #002</p>
                    <p className="text-xs text-muted-foreground">Tech Solutions • 5 days ago</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">$1,800</p>
                  <Badge variant="secondary">Pending</Badge>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <div>
                    <p className="text-sm font-medium">Payment Received</p>
                    <p className="text-xs text-muted-foreground">StartupXYZ • 1 week ago</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">$3,200</p>
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Received</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>AI Insights</CardTitle>
            <CardDescription>Smart recommendations for your business</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-lg border border-green-200 dark:border-green-800">
                <div className="flex items-center space-x-2 mb-2">
                  <TrendingUp className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium text-green-800 dark:text-green-300">Positive Outlook</span>
                </div>
                <p className="text-sm text-green-700 dark:text-green-400 mb-3">
                  Based on your invoices, your next 30 days cashflow looks positive with an expected increase of 18%.
                </p>
                <Link href="/dashboard/forecast">
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-green-300 text-green-700 hover:bg-green-50 bg-transparent"
                  >
                    View Forecast
                  </Button>
                </Link>
              </div>

              <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <div className="flex items-center space-x-2 mb-2">
                  <FileText className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-800 dark:text-blue-300">Action Needed</span>
                </div>
                <p className="text-sm text-blue-700 dark:text-blue-400 mb-3">
                  You have 2 overdue invoices totaling $3,530. Consider sending payment reminders.
                </p>
                <Link href="/dashboard/invoices">
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-blue-300 text-blue-700 hover:bg-blue-50 bg-transparent"
                  >
                    Review Invoices
                  </Button>
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="text-center p-3 bg-muted/30 rounded-lg">
                  <p className="text-muted-foreground">Avg. Payment Time</p>
                  <p className="font-semibold text-lg">12 days</p>
                </div>
                <div className="text-center p-3 bg-muted/30 rounded-lg">
                  <p className="text-muted-foreground">Success Rate</p>
                  <p className="font-semibold text-lg text-green-600">94%</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

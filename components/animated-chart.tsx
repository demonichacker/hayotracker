"use client"

import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const forecastData = [
  { month: "Jan", income: 8500, expenses: 6200 },
  { month: "Feb", income: 9200, expenses: 6800 },
  { month: "Mar", income: 10100, expenses: 7200 },
  { month: "Apr", income: 11500, expenses: 7800 },
  { month: "May", income: 12200, expenses: 8100 },
  { month: "Jun", income: 13800, expenses: 8500 },
]

const invoiceData = [
  { month: "Jan", invoiced: 8500, paid: 7200 },
  { month: "Feb", invoiced: 9200, paid: 8800 },
  { month: "Mar", invoiced: 10100, paid: 9500 },
  { month: "Apr", invoiced: 11500, paid: 10200 },
  { month: "May", invoiced: 12200, paid: 11800 },
  { month: "Jun", invoiced: 13800, paid: 12900 },
]

interface AnimatedChartProps {
  type: "line" | "bar"
  title: string
  description: string
}

export function AnimatedChart({ type, title, description }: AnimatedChartProps) {
  const data = type === "line" ? forecastData : invoiceData

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            {type === "line" ? (
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-muted-foreground" />
                <YAxis className="text-muted-foreground" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="income"
                  stroke="url(#incomeGradient)"
                  strokeWidth={3}
                  dot={{ fill: "#ef4444", strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, fill: "#ef4444" }}
                />
                <Line
                  type="monotone"
                  dataKey="expenses"
                  stroke="url(#expenseGradient)"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ fill: "#f97316", strokeWidth: 2, r: 3 }}
                />
                <defs>
                  <linearGradient id="incomeGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="50%" stopColor="#f43f5e" />
                    <stop offset="100%" stopColor="#f97316" />
                  </linearGradient>
                  <linearGradient id="expenseGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#f97316" />
                    <stop offset="100%" stopColor="#ef4444" />
                  </linearGradient>
                </defs>
              </LineChart>
            ) : (
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-muted-foreground" />
                <YAxis className="text-muted-foreground" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="invoiced" fill="url(#invoicedGradient)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="paid" fill="url(#paidGradient)" radius={[4, 4, 0, 0]} />
                <defs>
                  <linearGradient id="invoicedGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="50%" stopColor="#f43f5e" />
                    <stop offset="100%" stopColor="#f97316" />
                  </linearGradient>
                  <linearGradient id="paidGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                </defs>
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

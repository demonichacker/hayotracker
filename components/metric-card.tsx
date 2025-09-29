"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AnimatedCounter } from "./animated-counter"
import type { LucideIcon } from "lucide-react"

interface MetricCardProps {
  title: string
  value: string
  change: string
  changeType: "positive" | "negative"
  icon: LucideIcon
  delay?: number
}

export function MetricCard({ title, value, change, changeType, icon: Icon, delay = 0 }: MetricCardProps) {
  // Extract numeric value for animation
  const numericValue = Number.parseFloat(value.replace(/[^0-9.-]+/g, ""))
  const prefix = value.match(/^[^0-9.-]*/)?.[0] || ""
  const suffix = value.match(/[^0-9.-]*$/)?.[0] || ""

  return (
    <Card
      className="border-border/50 hover:shadow-xl transition-all duration-500 hover:scale-105 hover:-translate-y-1 group cursor-pointer"
      style={{
        animationDelay: `${delay}ms`,
        animation: "fadeInUp 0.8s ease-out forwards",
        opacity: 0,
        transform: "translateY(20px)",
      }}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium group-hover:text-red-500 transition-colors duration-300">
          {title}
        </CardTitle>
        <div className="p-2 bg-gradient-to-r from-red-500/10 via-rose-500/10 to-orange-400/10 rounded-lg group-hover:scale-110 transition-transform duration-300">
          <Icon className="h-4 w-4 text-red-500 group-hover:text-red-600 transition-colors duration-300" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold bg-gradient-to-r from-red-500 via-rose-500 to-orange-400 bg-clip-text text-transparent">
          <AnimatedCounter value={numericValue} duration={1.5} prefix={prefix} suffix={suffix} />
        </div>
        <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-2">
          <Badge
            variant={changeType === "positive" ? "default" : "destructive"}
            className={`transition-all duration-300 hover:scale-105 ${
              changeType === "positive"
                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-800"
                : "hover:bg-red-200 dark:hover:bg-red-800"
            }`}
          >
            {change}
          </Badge>
          <span>from last month</span>
        </div>
      </CardContent>
    </Card>
  )
}

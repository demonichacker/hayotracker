"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutDashboard, FileText, DollarSign, TrendingUp, Settings, LogOut, X } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

const navigation = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Invoices", href: "/dashboard/invoices", icon: FileText },
  { name: "Payments", href: "/dashboard/payments", icon: DollarSign },
  { name: "Forecast", href: "/dashboard/forecast", icon: TrendingUp },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
]

interface DashboardSidebarProps {
  onClose?: () => void
}

export function DashboardSidebar({ onClose }: DashboardSidebarProps) {
  const pathname = usePathname()
  const { logout } = useAuth()

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="flex h-full w-64 flex-col bg-card border-r border-border/40"
    >
      {/* Logo */}
      <div className="flex h-16 items-center px-6 border-b border-border/40">
        <Link href="/dashboard" className="flex items-center space-x-2 group flex-1">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            className="w-8 h-8 bg-gradient-to-r from-red-500 via-rose-500 to-orange-400 rounded-lg flex items-center justify-center"
          >
            <span className="text-white font-bold text-sm">H</span>
          </motion.div>
          <span className="text-xl font-bold text-foreground group-hover:text-red-500 transition-colors duration-300">
            HayoTracker
          </span>
        </Link>
        {onClose && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="lg:hidden"
          >
            <X className="h-5 w-5" />
          </Button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item, index) => {
          const isActive = pathname === item.href
          return (
            <motion.div
              key={item.name}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
            >
              <Link
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 group hover:scale-105",
                  isActive
                    ? "bg-gradient-to-r from-red-500/10 via-rose-500/10 to-orange-400/10 text-red-600 dark:text-red-400 shadow-lg"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                )}
              >
                <motion.div whileHover={{ scale: 1.2 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                  <item.icon
                    className={cn(
                      "mr-3 h-5 w-5 transition-colors duration-300",
                      isActive ? "text-red-500" : "group-hover:text-red-500",
                    )}
                  />
                </motion.div>
                {item.name}
              </Link>
            </motion.div>
          )
        })}
      </nav>

      {/* Logout */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.3 }}
        className="p-4 border-t border-border/40"
      >
        <Button
          onClick={logout}
          variant="ghost"
          className="w-full justify-start text-muted-foreground hover:text-foreground hover:bg-red-50 dark:hover:bg-red-950/20 transition-all duration-300 group"
        >
          <motion.div whileHover={{ scale: 1.2 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
            <LogOut className="mr-3 h-5 w-5 group-hover:text-red-500 transition-colors duration-300" />
          </motion.div>
          Logout
        </Button>
      </motion.div>
    </motion.div>
  )
}

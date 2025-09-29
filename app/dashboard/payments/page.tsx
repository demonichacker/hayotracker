"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useData } from "@/contexts/data-context"
import { PaymentForm } from "@/components/payment-form"
import { DollarSign, CreditCard, Banknote } from "lucide-react"

export default function PaymentsPage() {
  const { payments } = useData()

  const getMethodBadge = (method: string) => {
    switch (method) {
      case "bank_transfer":
        return <Badge variant="outline">Bank Transfer</Badge>
      case "credit_card":
        return <Badge variant="outline">Credit Card</Badge>
      case "paypal":
        return <Badge variant="outline">PayPal</Badge>
      case "check":
        return <Badge variant="outline">Check</Badge>
      default:
        return <Badge variant="outline">{method}</Badge>
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const totalReceived = payments.reduce((sum, payment) => sum + payment.amount, 0)
  const thisMonthPayments = payments.filter((payment) => {
    const paymentDate = new Date(payment.receivedDate)
    const now = new Date()
    return paymentDate.getMonth() === now.getMonth() && paymentDate.getFullYear() === now.getFullYear()
  })
  const thisMonthTotal = thisMonthPayments.reduce((sum, payment) => sum + payment.amount, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Payments</h2>
          <p className="text-muted-foreground">Track all your received payments.</p>
        </div>
        <PaymentForm />
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Received</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{formatCurrency(totalReceived)}</div>
            <p className="text-xs text-muted-foreground">{payments.length} total payments</p>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <CreditCard className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{formatCurrency(thisMonthTotal)}</div>
            <p className="text-xs text-muted-foreground">{thisMonthPayments.length} payments this month</p>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Payment</CardTitle>
            <Banknote className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {formatCurrency(payments.length > 0 ? totalReceived / payments.length : 0)}
            </div>
            <p className="text-xs text-muted-foreground">per payment received</p>
          </CardContent>
        </Card>
      </div>

      {/* Payments Table */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>Payment History</CardTitle>
          <CardDescription>A complete record of all payments you've received.</CardDescription>
        </CardHeader>
        <CardContent>
          {payments.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <DollarSign className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No payments recorded</h3>
              <p className="text-muted-foreground mb-4">Record your first payment to start tracking your income.</p>
              <PaymentForm />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Payment ID</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Received Date</TableHead>
                  <TableHead>Linked Invoice</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell className="font-medium">{payment.id}</TableCell>
                    <TableCell>{payment.clientName}</TableCell>
                    <TableCell className="text-green-600 font-medium">{formatCurrency(payment.amount)}</TableCell>
                    <TableCell>{getMethodBadge(payment.method)}</TableCell>
                    <TableCell>{formatDate(payment.receivedDate)}</TableCell>
                    <TableCell>{payment.invoiceId || "—"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

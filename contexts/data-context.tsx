"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export interface Invoice {
  id: string
  clientName: string
  amount: number
  status: "paid" | "pending" | "overdue"
  dueDate: string
  createdDate: string
  description: string
}

export interface Payment {
  id: string
  clientName: string
  amount: number
  receivedDate: string
  invoiceId?: string
  method: "bank_transfer" | "credit_card" | "paypal" | "check"
}

interface DataContextType {
  invoices: Invoice[]
  payments: Payment[]
  addInvoice: (invoice: Omit<Invoice, "id" | "createdDate">) => void
  addPayment: (payment: Omit<Payment, "id">) => void
  updateInvoiceStatus: (id: string, status: Invoice["status"]) => void
}

const DataContext = createContext<DataContextType | undefined>(undefined)

// Mock data
const mockInvoices: Invoice[] = [
  {
    id: "INV-001",
    clientName: "Acme Corp",
    amount: 2500,
    status: "paid",
    dueDate: "2025-01-15",
    createdDate: "2024-12-15",
    description: "Website development services",
  },
  {
    id: "INV-002",
    clientName: "Tech Solutions",
    amount: 1800,
    status: "pending",
    dueDate: "2025-01-20",
    createdDate: "2024-12-20",
    description: "Mobile app consultation",
  },
  {
    id: "INV-003",
    clientName: "StartupXYZ",
    amount: 3200,
    status: "paid",
    dueDate: "2025-01-10",
    createdDate: "2024-12-10",
    description: "Full-stack development",
  },
  {
    id: "INV-004",
    clientName: "Design Studio",
    amount: 1200,
    status: "overdue",
    dueDate: "2024-12-30",
    createdDate: "2024-11-30",
    description: "UI/UX design services",
  },
]

const mockPayments: Payment[] = [
  {
    id: "PAY-001",
    clientName: "Acme Corp",
    amount: 2500,
    receivedDate: "2025-01-10",
    invoiceId: "INV-001",
    method: "bank_transfer",
  },
  {
    id: "PAY-002",
    clientName: "StartupXYZ",
    amount: 3200,
    receivedDate: "2025-01-08",
    invoiceId: "INV-003",
    method: "credit_card",
  },
  {
    id: "PAY-003",
    clientName: "Freelance Client",
    amount: 800,
    receivedDate: "2025-01-05",
    method: "paypal",
  },
]

export function DataProvider({ children }: { children: ReactNode }) {
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices)
  const [payments, setPayments] = useState<Payment[]>(mockPayments)

  const addInvoice = (invoiceData: Omit<Invoice, "id" | "createdDate">) => {
    const newInvoice: Invoice = {
      ...invoiceData,
      id: `INV-${String(invoices.length + 1).padStart(3, "0")}`,
      createdDate: new Date().toISOString().split("T")[0],
    }
    setInvoices((prev) => [newInvoice, ...prev])
  }

  const addPayment = (paymentData: Omit<Payment, "id">) => {
    const newPayment: Payment = {
      ...paymentData,
      id: `PAY-${String(payments.length + 1).padStart(3, "0")}`,
    }
    setPayments((prev) => [newPayment, ...prev])

    // If payment is linked to an invoice, update invoice status
    if (paymentData.invoiceId) {
      updateInvoiceStatus(paymentData.invoiceId, "paid")
    }
  }

  const updateInvoiceStatus = (id: string, status: Invoice["status"]) => {
    setInvoices((prev) => prev.map((invoice) => (invoice.id === id ? { ...invoice, status } : invoice)))
  }

  return (
    <DataContext.Provider value={{ invoices, payments, addInvoice, addPayment, updateInvoiceStatus }}>
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider")
  }
  return context
}

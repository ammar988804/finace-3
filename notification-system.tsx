"use client"

import { useState, useEffect } from "react"
import { Bell, X, AlertTriangle, Clock, DollarSign } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface Bill {
  id: string // Changed from number to string to match admin dashboard
  vendor_name: string
  amount: number
  due_date: string
  status: string
  bill_type: string
}

interface NotificationSystemProps {
  bills: Bill[]
}

interface Notification {
  id: string
  type: "overdue" | "urgent" | "warning"
  title: string
  message: string
  bill?: Bill
  timestamp: Date
}

export function NotificationSystem({ bills }: NotificationSystemProps) {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [showNotifications, setShowNotifications] = useState(false)
  const [hasNewNotifications, setHasNewNotifications] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const getBillUrgency = (bill: Bill) => {
    const today = new Date()
    const dueDate = new Date(bill.due_date)
    const daysUntilDue = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

    if (bill.status === "overdue" || daysUntilDue < 0) {
      return { level: "overdue", text: `${Math.abs(daysUntilDue)} days overdue`, color: "bg-red-600" }
    } else if (daysUntilDue <= 3) {
      return { level: "urgent", text: `Due in ${daysUntilDue} days`, color: "bg-orange-600" }
    } else if (daysUntilDue <= 7) {
      return { level: "warning", text: `Due in ${daysUntilDue} days`, color: "bg-yellow-600" }
    }
    return { level: "normal", text: `Due in ${daysUntilDue} days`, color: "bg-green-600" }
  }

  // Generate notifications based on bills
  useEffect(() => {
    const newNotifications: Notification[] = []

    bills.forEach((bill) => {
      if (bill.status === "pending") {
        const urgency = getBillUrgency(bill)

        if (urgency.level === "overdue") {
          newNotifications.push({
            id: `overdue-${bill.id}`,
            type: "overdue",
            title: "Overdue Bill",
            message: `${bill.vendor_name} bill of ${formatCurrency(bill.amount)} is overdue`,
            bill,
            timestamp: new Date(),
          })
        } else if (urgency.level === "urgent") {
          newNotifications.push({
            id: `urgent-${bill.id}`,
            type: "urgent",
            title: "Urgent Bill",
            message: `${bill.vendor_name} bill of ${formatCurrency(bill.amount)} is due soon`,
            bill,
            timestamp: new Date(),
          })
        } else if (urgency.level === "warning") {
          newNotifications.push({
            id: `warning-${bill.id}`,
            type: "warning",
            title: "Upcoming Bill",
            message: `${bill.vendor_name} bill of ${formatCurrency(bill.amount)} is due this week`,
            bill,
            timestamp: new Date(),
          })
        }
      }
    })

    // Check if there are new notifications
    const hasNew = newNotifications.length > notifications.length
    setNotifications(newNotifications)
    setHasNewNotifications(hasNew)
  }, [bills])

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "overdue":
        return <AlertTriangle className="h-4 w-4 text-red-400" />
      case "urgent":
        return <Clock className="h-4 w-4 text-orange-400" />
      case "warning":
        return <DollarSign className="h-4 w-4 text-yellow-400" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "overdue":
        return "border-red-500/50 bg-red-600/20"
      case "urgent":
        return "border-orange-500/50 bg-orange-600/20"
      case "warning":
        return "border-yellow-500/50 bg-yellow-600/20"
      default:
        return "border-white/20 bg-white/10"
    }
  }

  return (
    <div className="relative">
      {/* Notification Bell */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => {
          setShowNotifications(!showNotifications)
          setHasNewNotifications(false)
        }}
        className="relative border-blue-500 bg-blue-600 text-white hover:bg-blue-700 hover:border-blue-400"
      >
        <Bell className="h-4 w-4" />
        {notifications.length > 0 && (
          <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center bg-red-600 text-white text-xs">
            {notifications.length}
          </Badge>
        )}
        {hasNewNotifications && (
          <div className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full animate-pulse" />
        )}
      </Button>

      {/* Notification Dropdown */}
      {showNotifications && (
        <div className="absolute right-0 top-12 w-96 max-h-96 overflow-y-auto z-50">
          <Card className="bg-gray-900/95 backdrop-blur-sm border-white/20 shadow-xl">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white font-medium">Bill Notifications</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowNotifications(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {notifications.length === 0 ? (
                <p className="text-gray-400 text-center py-4">No pending bill notifications</p>
              ) : (
                <div className="space-y-3">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-3 rounded-lg border ${getNotificationColor(notification.type)}`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          {getNotificationIcon(notification.type)}
                          <div className="flex-1">
                            <h4 className="text-white font-medium text-sm">{notification.title}</h4>
                            <p className="text-gray-300 text-xs mt-1">{notification.message}</p>
                            {notification.bill && (
                              <div className="mt-2 text-xs text-gray-400">
                                Due: {new Date(notification.bill.due_date).toLocaleDateString()}
                              </div>
                            )}
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => dismissNotification(notification.id)}
                          className="text-gray-400 hover:text-white h-6 w-6 p-0"
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Toast Notifications for Critical Bills */}
      {notifications.filter((n) => n.type === "overdue").length > 0 && (
        <div className="fixed top-4 right-4 z-50">
          <Card className="bg-red-900 backdrop-blur-sm border-red-400 shadow-xl animate-pulse">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="h-5 w-5 text-red-200" />
                <div>
                  <h4 className="text-white font-bold">Critical Alert</h4>
                  <p className="text-red-100 text-sm font-medium">
                    {notifications.filter((n) => n.type === "overdue").length} overdue bills require immediate attention
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    // Dismiss all overdue notifications
                    const overdueIds = notifications.filter((n) => n.type === "overdue").map((n) => n.id)
                    overdueIds.forEach((id) => dismissNotification(id))
                  }}
                  className="text-red-200 hover:text-white hover:bg-red-800 h-6 w-6 p-0 ml-2"
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

"use client"
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, DollarSign, Receipt, UserCheck, AlertCircle, LogOut, TrendingUp } from "lucide-react"
import { signOut } from "@/lib/actions"

import { NotificationSystem } from "./notification-system"

interface AdminDashboardProps {
  employees: any[]
  bills: any[]
  expenses: any[]
  salaries: any[]
  totals: any
}

interface Bill {
  id: string
  vendor_name: string
  bill_type: string
  amount: number
  due_date: string
  status: string
}

export function AdminDashboard({ employees, bills, expenses, salaries, totals }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [showAddEmployee, setShowAddEmployee] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState(null)
  const [showAddBill, setShowAddBill] = useState(false)
  const [editingBill, setEditingBill] = useState(null)
  const [showAddExpense, setShowAddExpense] = useState(false)
  const [selectedMonth, setSelectedMonth] = useState("")
  const [selectedYear, setSelectedYear] = useState("")
  const [filteredSalaries, setFilteredSalaries] = useState(salaries)

  const getEmployeeTitleInfo = (position: string) => {
    const titleMap: Record<string, { level: string; color: string; icon: string }> = {
      CEO: { level: "Executive", color: "bg-purple-600", icon: "👑" },
      CTO: { level: "Executive", color: "bg-purple-600", icon: "👑" },
      CFO: { level: "Executive", color: "bg-purple-600", icon: "👑" },
      "VP Engineering": { level: "Senior Leadership", color: "bg-blue-600", icon: "🎯" },
      "VP Sales": { level: "Senior Leadership", color: "bg-blue-600", icon: "🎯" },
      "VP Marketing": { level: "Senior Leadership", color: "bg-blue-600", icon: "🎯" },
      "Engineering Manager": { level: "Management", color: "bg-green-600", icon: "⚡" },
      "Product Manager": { level: "Management", color: "bg-green-600", icon: "⚡" },
      "Sales Manager": { level: "Management", color: "bg-green-600", icon: "⚡" },
      "Senior Software Engineer": { level: "Senior", color: "bg-indigo-600", icon: "🚀" },
      "Senior Designer": { level: "Senior", color: "bg-indigo-600", icon: "🚀" },
      "Senior Analyst": { level: "Senior", color: "bg-indigo-600", icon: "🚀" },
      "Software Engineer": { level: "Mid-Level", color: "bg-teal-600", icon: "💻" },
      Designer: { level: "Mid-Level", color: "bg-teal-600", icon: "💻" },
      "Marketing Specialist": { level: "Mid-Level", color: "bg-teal-600", icon: "💻" },
      "Junior Developer": { level: "Junior", color: "bg-orange-600", icon: "🌱" },
      "Junior Designer": { level: "Junior", color: "bg-orange-600", icon: "🌱" },
      Intern: { level: "Intern", color: "bg-gray-600", icon: "📚" },
    }
    return titleMap[position] || { level: "Staff", color: "bg-slate-600", icon: "👤" }
  }

  const getBillUrgency = (bill: Bill) => {
    const today = new Date()
    const dueDate = new Date(bill.due_date)
    const daysUntilDue = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

    if (bill.status === "paid") return { level: "paid", color: "bg-green-600", text: "Paid" }
    if (daysUntilDue < 0)
      return { level: "overdue", color: "bg-red-600", text: `${Math.abs(daysUntilDue)} days overdue` }
    if (daysUntilDue <= 3) return { level: "urgent", color: "bg-orange-600", text: `Due in ${daysUntilDue} days` }
    if (daysUntilDue <= 7) return { level: "warning", color: "bg-yellow-600", text: `Due in ${daysUntilDue} days` }
    return { level: "normal", color: "bg-blue-600", text: `Due in ${daysUntilDue} days` }
  }

  const getPendingBillsWithUrgency = () => {
    return bills
      .filter((bill) => bill.status === "pending")
      .map((bill) => ({ ...bill, urgency: getBillUrgency(bill) }))
      .sort((a, b) => {
        const urgencyOrder = { overdue: 0, urgent: 1, warning: 2, normal: 3 }
        return (
          urgencyOrder[a.urgency.level as keyof typeof urgencyOrder] -
          urgencyOrder[b.urgency.level as keyof typeof urgencyOrder]
        )
      })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const getMonthName = (month: string) => {
    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ]
    return monthNames[Number.parseInt(month) - 1]
  }

  const clearFilters = () => {
    setSelectedMonth("")
    setSelectedYear("")
    setFilteredSalaries(salaries)
  }

  useEffect(() => {
    if (selectedMonth && selectedYear) {
      setFilteredSalaries(
        salaries.filter((salary) => salary.payment_month === selectedMonth && salary.payment_year === selectedYear),
      )
    } else {
      setFilteredSalaries(salaries)
    }
  }, [selectedMonth, selectedYear, salaries])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Finance Dashboard</h1>
            <p className="text-slate-400">Manage your company's financial operations</p>
          </div>
          <div className="flex items-center space-x-4">
            <NotificationSystem bills={bills} />
            <form action={signOut}>
              <Button
                type="submit"
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 bg-transparent"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </form>
          </div>
        </div>

        {/* Urgent Action Banner */}
        {bills.filter((bill) => {
          const today = new Date()
          const dueDate = new Date(bill.due_date)
          const daysUntilDue = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
          return bill.status === "pending" && (bill.status === "overdue" || daysUntilDue < 0)
        }).length > 0 && (
          <div className="mb-6 p-4 bg-red-600/20 border border-red-500/50 rounded-lg">
            <div className="flex items-center space-x-3">
              <AlertCircle className="h-5 w-5 text-red-400" />
              <div>
                <h3 className="text-white font-medium">Urgent Action Required</h3>
                <p className="text-red-200 text-sm">You have overdue bills that need immediate attention.</p>
              </div>
            </div>
          </div>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-white/10 backdrop-blur-sm">
            <TabsTrigger value="overview" className="data-[state=active]:bg-white/20">
              Overview
            </TabsTrigger>
            <TabsTrigger value="employees" className="data-[state=active]:bg-white/20">
              Employees
            </TabsTrigger>
            <TabsTrigger value="bills" className="data-[state=active]:bg-white/20">
              Bills
            </TabsTrigger>
            <TabsTrigger value="expenses" className="data-[state=active]:bg-white/20">
              Expenses
            </TabsTrigger>
            <TabsTrigger value="salaries" className="data-[state=active]:bg-white/20">
              Salaries
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-slate-200">Active Employees</CardTitle>
                  <Users className="h-4 w-4 text-blue-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">{totals.activeEmployees}</div>
                  <p className="text-xs text-slate-400">Total workforce</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-slate-200">Monthly Salaries</CardTitle>
                  <DollarSign className="h-4 w-4 text-green-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">{formatCurrency(totals.totalSalaries)}</div>
                  <p className="text-xs text-slate-400">December 2024</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-slate-200">Office Bills</CardTitle>
                  <Receipt className="h-4 w-4 text-orange-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">{formatCurrency(totals.totalBills)}</div>
                  <p className="text-xs text-slate-400">{totals.pendingBills} pending</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-slate-200">Unwanted Expenses</CardTitle>
                  <UserCheck className="h-4 w-4 text-purple-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">{formatCurrency(totals.totalExpenses)}</div>
                  <p className="text-xs text-slate-400">This month</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <AlertCircle className="h-5 w-5 mr-2 text-orange-400" />
                    Bill Reminders
                    {getPendingBillsWithUrgency().filter((bill) => bill.urgency.level === "overdue").length > 0 && (
                      <Badge className="ml-2 bg-red-600 text-white">
                        {getPendingBillsWithUrgency().filter((bill) => bill.urgency.level === "overdue").length} Overdue
                      </Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {getPendingBillsWithUrgency()
                      .slice(0, 6)
                      .map((bill) => (
                        <div
                          key={bill.id}
                          className={`flex justify-between items-center p-3 rounded-lg ${
                            bill.urgency.level === "overdue"
                              ? "bg-red-600/20 border border-red-500/30"
                              : bill.urgency.level === "urgent"
                                ? "bg-orange-600/20 border border-orange-500/30"
                                : "bg-white/5"
                          }`}
                        >
                          <div>
                            <p className="text-white font-medium">{bill.vendor_name}</p>
                            <p className="text-sm text-slate-400">{bill.bill_type}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-white font-medium">{formatCurrency(bill.amount)}</p>
                            <Badge className={`text-xs ${bill.urgency.color} text-white`}>{bill.urgency.text}</Badge>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2 text-green-400" />
                    Recent Expenses
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {expenses.slice(0, 5).map((expense) => (
                      <div key={expense.id} className="flex justify-between items-center">
                        <div>
                          <p className="text-white font-medium">{expense.guest_name}</p>
                          <p className="text-sm text-slate-400">{expense.expense_type}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-white font-medium">{formatCurrency(expense.amount)}</p>
                          <p className="text-sm text-slate-400">{formatDate(expense.expense_date)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="employees" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white">Employee Directory</CardTitle>
                <Button onClick={() => setShowAddEmployee(true)} className="bg-blue-600 hover:bg-blue-700">
                  Add Employee
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {employees.map((employee) => {
                    const titleInfo = getEmployeeTitleInfo(employee.position)
                    const isEditing = editingEmployee === employee.id

                    return (
                      <div key={employee.id} className="p-4 bg-white/5 rounded-lg border border-white/10">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center space-x-4">
                            <div
                              className={`w-12 h-12 rounded-full ${titleInfo.color} flex items-center justify-center text-white font-bold`}
                            >
                              {titleInfo.icon}
                            </div>
                            <div>
                              <h3 className="text-white font-medium">
                                {employee.first_name} {employee.last_name}
                              </h3>
                              <div className="flex items-center space-x-2">
                                <Badge className={`${titleInfo.color} text-white`}>{employee.position}</Badge>
                                <span className="text-slate-400 text-sm">• {employee.department}</span>
                              </div>
                              <p className="text-slate-400 text-sm">{employee.email}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <div className="text-right">
                              <p className="text-white font-medium">{formatCurrency(employee.monthly_salary)}</p>
                              <p className="text-slate-400 text-sm">Monthly</p>
                            </div>
                            <Button
                              onClick={() => setEditingEmployee(employee.id)}
                              variant="outline"
                              size="sm"
                              className="border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white transition-colors"
                            >
                              Edit
                            </Button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bills" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white flex items-center">
                  Office Bills
                  {getPendingBillsWithUrgency().filter(
                    (bill) => bill.urgency.level === "overdue" || bill.urgency.level === "urgent",
                  ).length > 0 && (
                    <Badge className="ml-2 bg-red-600 text-white animate-pulse">
                      {
                        getPendingBillsWithUrgency().filter(
                          (bill) => bill.urgency.level === "overdue" || bill.urgency.level === "urgent",
                        ).length
                      }{" "}
                      Urgent
                    </Badge>
                  )}
                </CardTitle>
                <Button onClick={() => setShowAddBill(true)} className="bg-blue-600 hover:bg-blue-700">
                  Add Bill
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {bills.map((bill) => {
                    const urgency = getBillUrgency(bill)

                    return (
                      <div
                        key={bill.id}
                        className={`p-4 rounded-lg border ${
                          urgency.level === "overdue"
                            ? "bg-red-600/20 border-red-500/50"
                            : urgency.level === "urgent"
                              ? "bg-orange-600/20 border-orange-500/50"
                              : urgency.level === "warning"
                                ? "bg-yellow-600/20 border-yellow-500/50"
                                : "bg-white/5 border-white/10"
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <h3 className="text-white font-medium flex items-center space-x-2">
                              <span>{bill.vendor_name}</span>
                              {urgency.level === "overdue" && <AlertCircle className="h-4 w-4 text-red-400" />}
                            </h3>
                            <p className="text-slate-400">{bill.bill_type}</p>
                            <p className="text-sm text-slate-500">{bill.description}</p>
                          </div>
                          <div className="flex items-center space-x-4">
                            <div className="text-right">
                              <p className="text-white font-medium">{formatCurrency(bill.amount)}</p>
                              <div className="flex items-center space-x-2">
                                <Badge className={`${urgency.color} text-white`}>{urgency.text}</Badge>
                              </div>
                            </div>
                            <Button
                              onClick={() => setEditingBill(bill.id)}
                              variant="outline"
                              size="sm"
                              className="border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white transition-colors"
                            >
                              Edit
                            </Button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="expenses" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white">Unwanted Expenses</CardTitle>
                <Button onClick={() => setShowAddExpense(true)} className="bg-blue-600 hover:bg-blue-700">
                  Add Expense
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {expenses.map((expense) => (
                    <div key={expense.id} className="p-4 bg-white/5 rounded-lg border border-white/10">
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="text-white font-medium">{expense.guest_name}</h3>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge className="bg-purple-600 text-white">{expense.expense_type}</Badge>
                            {expense.expense_category && (
                              <Badge className="bg-blue-600 text-white">{expense.expense_category}</Badge>
                            )}
                            {expense.priority && (
                              <Badge
                                className={`${expense.priority === "high" ? "bg-red-600" : expense.priority === "medium" ? "bg-yellow-600" : "bg-green-600"} text-white`}
                              >
                                {expense.priority}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-slate-500 mt-1">{expense.description}</p>
                          {expense.department && (
                            <p className="text-xs text-slate-400 mt-1">Department: {expense.department}</p>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="text-white font-medium">{formatCurrency(expense.amount)}</p>
                          <p className="text-slate-400 text-sm">{formatDate(expense.expense_date)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="salaries" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white">
                  {selectedMonth && selectedYear
                    ? `${getMonthName(selectedMonth)} ${selectedYear} Salary Payments`
                    : "All Salary Payments"}
                  <span className="text-sm font-normal text-slate-400 ml-2">({filteredSalaries.length} payments)</span>
                </CardTitle>
                <div className="flex items-center space-x-2">
                  <select
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    className="px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white text-sm"
                  >
                    <option value="">All Months</option>
                    {Array.from({ length: 12 }, (_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {getMonthName((i + 1).toString())}
                      </option>
                    ))}
                  </select>
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white text-sm"
                  >
                    <option value="">All Years</option>
                    <option value="2024">2024</option>
                    <option value="2023">2023</option>
                  </select>
                  <Button
                    onClick={clearFilters}
                    variant="outline"
                    size="sm"
                    className="border-gray-400 text-gray-300 hover:bg-gray-600 hover:text-white bg-transparent"
                  >
                    Clear
                  </Button>
                  <Button onClick={() => setShowAddExpense(true)} className="bg-blue-600 hover:bg-blue-700">
                    Process Salaries
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredSalaries.map((salary) => (
                    <div key={salary.id} className="p-4 bg-white/5 rounded-lg border border-white/10">
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="text-white font-medium">
                            {salary.employee.first_name} {salary.employee.last_name}
                          </h3>
                          <p className="text-slate-400">{salary.employee.position}</p>
                          <p className="text-sm text-slate-500">
                            {getMonthName(salary.payment_month.toString())} {salary.payment_year}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-white font-medium">{formatCurrency(salary.amount)}</p>
                          <div className="flex items-center space-x-2">
                            <Badge
                              className={`${salary.status === "paid" ? "bg-green-600" : "bg-yellow-600"} text-white`}
                            >
                              {salary.status}
                            </Badge>
                          </div>
                          <p className="text-slate-400 text-sm">{formatDate(salary.payment_date)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default AdminDashboard

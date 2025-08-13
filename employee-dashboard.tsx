"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  User,
  DollarSign,
  Building2,
  LogOut,
  Clock,
  Target,
  FileText,
  BarChart3,
  PieChartIcon as RechartsPieChart,
  PhoneIcon as Cell,
  XIcon as XAxis,
  Axis3dIcon as YAxis,
  MapIcon as CartesianGrid,
  StarIcon as Legend,
  ContainerIcon as ResponsiveContainer,
} from "lucide-react"
import { signOut } from "@/lib/actions"
import { Line, LineChart, Bar, BarChart, Pie } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

interface Employee {
  id: string
  email: string
  first_name: string
  last_name: string
  position: string
  department: string
  monthly_salary: number
  hire_date: string
}

interface SalaryPayment {
  id: string
  amount: number
  payment_month: number
  payment_year: number
  payment_date: string
  status: string
}

interface Expense {
  guest_name: string
  expense_type: string
  amount: number
  expense_date: string
}

interface CompanyStats {
  totalEmployees: number
  monthlyOfficeExpenses: number
}

interface EmployeeDashboardProps {
  employee: Employee
  salaryPayments: SalaryPayment[]
  recentExpenses: Expense[]
  companyStats: CompanyStats
}

export default function EmployeeDashboard({
  employee,
  salaryPayments,
  recentExpenses,
  companyStats,
}: EmployeeDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [attendanceData] = useState([
    { month: "Jan", present: 22, absent: 0, late: 1 },
    { month: "Feb", present: 20, absent: 1, late: 0 },
    { month: "Mar", present: 23, absent: 0, late: 2 },
    { month: "Apr", present: 21, absent: 1, late: 1 },
    { month: "May", present: 22, absent: 0, late: 0 },
    { month: "Jun", present: 21, absent: 2, late: 1 },
  ])

  const [performanceData] = useState([
    { month: "Jan", score: 85, target: 80 },
    { month: "Feb", score: 88, target: 80 },
    { month: "Mar", score: 92, target: 80 },
    { month: "Apr", score: 87, target: 80 },
    { month: "May", score: 94, target: 80 },
    { month: "Jun", score: 91, target: 80 },
  ])

  const [expenseBreakdown] = useState([
    { name: "Travel", value: 2400, color: "#8884d8" },
    { name: "Meals", value: 1200, color: "#82ca9d" },
    { name: "Equipment", value: 800, color: "#ffc658" },
    { name: "Training", value: 600, color: "#ff7300" },
  ])

  const [leaveRequests, setLeaveRequests] = useState([
    { id: 1, type: "Vacation", startDate: "2024-07-15", endDate: "2024-07-19", status: "approved", days: 5 },
    { id: 2, type: "Sick Leave", startDate: "2024-06-10", endDate: "2024-06-10", status: "approved", days: 1 },
    { id: 3, type: "Personal", startDate: "2024-08-05", endDate: "2024-08-07", status: "pending", days: 3 },
  ])

  const [newLeaveRequest, setNewLeaveRequest] = useState({
    type: "",
    startDate: "",
    endDate: "",
    reason: "",
  })

  const [monthlyGoals] = useState([
    { id: 1, title: "Complete Project Alpha", progress: 85, deadline: "2024-07-30", status: "on-track" },
    { id: 2, title: "Client Presentation", progress: 100, deadline: "2024-07-15", status: "completed" },
    { id: 3, title: "Team Training Session", progress: 60, deadline: "2024-08-10", status: "at-risk" },
    { id: 4, title: "Process Documentation", progress: 40, deadline: "2024-08-20", status: "on-track" },
  ])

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

  const getMonthName = (month: number) => {
    const months = [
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
    return months[month - 1]
  }

  const calculateYearToDate = () => {
    const currentYear = new Date().getFullYear()
    return salaryPayments
      .filter((payment) => payment.payment_year === currentYear && payment.status === "paid")
      .reduce((sum, payment) => sum + Number(payment.amount), 0)
  }

  const yearsOfService = () => {
    const hireDate = new Date(employee.hire_date)
    const today = new Date()
    const years = today.getFullYear() - hireDate.getFullYear()
    const months = today.getMonth() - hireDate.getMonth()

    if (months < 0 || (months === 0 && today.getDate() < hireDate.getDate())) {
      return years - 1
    }
    return years
  }

  const calculateAttendanceRate = () => {
    const totalPresent = attendanceData.reduce((sum, month) => sum + month.present, 0)
    const totalDays = attendanceData.reduce((sum, month) => sum + month.present + month.absent, 0)
    return Math.round((totalPresent / totalDays) * 100)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <div className="text-green-400">✓</div>
      case "on-track":
        return <div className="text-blue-400">→</div>
      case "at-risk":
        return <div className="text-orange-400">⚠</div>
      default:
        return <div className="text-red-400">✗</div>
    }
  }

  const handleLeaveSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const startDate = new Date(newLeaveRequest.startDate)
    const endDate = new Date(newLeaveRequest.endDate)
    const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1

    const newRequest = {
      id: leaveRequests.length + 1,
      type: newLeaveRequest.type,
      startDate: newLeaveRequest.startDate,
      endDate: newLeaveRequest.endDate,
      status: "pending" as const,
      days: days,
    }

    setLeaveRequests([...leaveRequests, newRequest])
    setNewLeaveRequest({ type: "", startDate: "", endDate: "", reason: "" })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <Building2 className="h-8 w-8 text-blue-400" />
              <div>
                <h1 className="text-xl font-semibold text-white">Employee Portal</h1>
                <p className="text-sm text-slate-300">
                  Welcome, {employee.first_name} {employee.last_name}
                </p>
              </div>
            </div>
            <form action={signOut}>
              <Button
                variant="outline"
                size="sm"
                className="border-white/20 text-white hover:bg-white/10 bg-transparent"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </form>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-white/10 border-white/20">
            <TabsTrigger value="overview" className="data-[state=active]:bg-blue-600">
              Overview
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-blue-600">
              Analytics
            </TabsTrigger>
            <TabsTrigger value="attendance" className="data-[state=active]:bg-blue-600">
              Attendance
            </TabsTrigger>
            <TabsTrigger value="goals" className="data-[state=active]:bg-blue-600">
              Goals
            </TabsTrigger>
            <TabsTrigger value="leave" className="data-[state=active]:bg-blue-600">
              Leave
            </TabsTrigger>
            <TabsTrigger value="profile" className="data-[state=active]:bg-blue-600">
              Profile
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Enhanced Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-slate-200">Monthly Salary</CardTitle>
                  <DollarSign className="h-4 w-4 text-green-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">{formatCurrency(employee.monthly_salary)}</div>
                  <p className="text-xs text-slate-400">Gross monthly pay</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-slate-200">Attendance Rate</CardTitle>
                  <Clock className="h-4 w-4 text-blue-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">{calculateAttendanceRate()}%</div>
                  <p className="text-xs text-slate-400">Last 6 months</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-slate-200">Performance</CardTitle>
                  <Target className="h-4 w-4 text-purple-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">91%</div>
                  <p className="text-xs text-slate-400">Current month score</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-slate-200">Active Goals</CardTitle>
                  <FileText className="h-4 w-4 text-orange-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">
                    {monthlyGoals.filter((g) => g.status !== "completed").length}
                  </div>
                  <p className="text-xs text-slate-400">In progress</p>
                </CardContent>
              </Card>
            </div>

            {/* Quick Stats Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2 text-blue-400" />
                    Monthly Performance Trend
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      score: { label: "Score", color: "hsl(var(--chart-1))" },
                      target: { label: "Target", color: "hsl(var(--chart-2))" },
                    }}
                    className="h-[200px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={performanceData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="month" stroke="#9CA3AF" />
                        <YAxis stroke="#9CA3AF" />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Line type="monotone" dataKey="score" stroke="var(--color-score)" strokeWidth={2} />
                        <Line type="monotone" dataKey="target" stroke="var(--color-target)" strokeDasharray="5 5" />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <RechartsPieChart className="h-5 w-5 mr-2 text-green-400" />
                    Expense Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      travel: { label: "Travel", color: "#8884d8" },
                      meals: { label: "Meals", color: "#82ca9d" },
                      equipment: { label: "Equipment", color: "#ffc658" },
                      training: { label: "Training", color: "#ff7300" },
                    }}
                    className="h-[200px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsPieChart>
                        <Pie
                          data={expenseBreakdown}
                          cx="50%"
                          cy="50%"
                          outerRadius={60}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                          {expenseBreakdown.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <ChartTooltip content={<ChartTooltipContent />} />
                      </RechartsPieChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">Salary History Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      amount: { label: "Amount", color: "hsl(var(--chart-1))" },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={salaryPayments.slice(-6)}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis
                          dataKey="payment_month"
                          stroke="#9CA3AF"
                          tickFormatter={(month) => getMonthName(month).slice(0, 3)}
                        />
                        <YAxis stroke="#9CA3AF" tickFormatter={(value) => `$${value / 1000}k`} />
                        <ChartTooltip
                          content={<ChartTooltipContent />}
                          formatter={(value) => [formatCurrency(Number(value)), "Salary"]}
                        />
                        <Bar dataKey="amount" fill="var(--color-amount)" />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">Attendance Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      present: { label: "Present", color: "#10b981" },
                      absent: { label: "Absent", color: "#ef4444" },
                      late: { label: "Late", color: "#f59e0b" },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={attendanceData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="month" stroke="#9CA3AF" />
                        <YAxis stroke="#9CA3AF" />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Legend />
                        <Bar dataKey="present" stackId="a" fill="var(--color-present)" />
                        <Bar dataKey="absent" stackId="a" fill="var(--color-absent)" />
                        <Bar dataKey="late" stackId="a" fill="var(--color-late)" />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="attendance" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-center">This Month</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-3xl font-bold text-green-400">21</div>
                  <p className="text-slate-300">Days Present</p>
                </CardContent>
              </Card>
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-center">Late Arrivals</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-3xl font-bold text-orange-400">1</div>
                  <p className="text-slate-300">This Month</p>
                </CardContent>
              </Card>
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-center">Sick Days</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-3xl font-bold text-red-400">2</div>
                  <p className="text-slate-300">Remaining</p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Detailed Attendance Record</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {attendanceData.map((month, index) => (
                    <div key={index} className="flex justify-between items-center p-4 bg-white/5 rounded-lg">
                      <div>
                        <h3 className="text-white font-medium">{month.month} 2024</h3>
                        <p className="text-slate-400">{month.present + month.absent} working days</p>
                      </div>
                      <div className="flex space-x-4 text-sm">
                        <span className="text-green-400">Present: {month.present}</span>
                        <span className="text-red-400">Absent: {month.absent}</span>
                        <span className="text-orange-400">Late: {month.late}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="goals" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Monthly Goals & Objectives</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {monthlyGoals.map((goal) => (
                    <div key={goal.id} className="p-4 bg-white/5 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(goal.status)}
                          <h3 className="text-white font-medium">{goal.title}</h3>
                        </div>
                        <Badge
                          variant={
                            goal.status === "completed"
                              ? "default"
                              : goal.status === "at-risk"
                                ? "destructive"
                                : "secondary"
                          }
                          className={
                            goal.status === "completed"
                              ? "bg-green-600"
                              : goal.status === "at-risk"
                                ? "bg-red-600"
                                : "bg-blue-600"
                          }
                        >
                          {goal.status.replace("-", " ")}
                        </Badge>
                      </div>
                      <div className="mb-2">
                        <div className="flex justify-between text-sm text-slate-300 mb-1">
                          <span>Progress</span>
                          <span>{goal.progress}%</span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              goal.progress === 100
                                ? "bg-green-500"
                                : goal.progress >= 70
                                  ? "bg-blue-500"
                                  : "bg-orange-500"
                            }`}
                            style={{ width: `${goal.progress}%` }}
                          ></div>
                        </div>
                      </div>
                      <p className="text-slate-400 text-sm">Deadline: {formatDate(goal.deadline)}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="leave" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Input className="h-5 w-5 mr-2" />
                    Request Leave
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleLeaveSubmit} className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-slate-300 block mb-2">Leave Type</label>
                      <Select
                        value={newLeaveRequest.type}
                        onValueChange={(value) => setNewLeaveRequest({ ...newLeaveRequest, type: value })}
                      >
                        <SelectTrigger className="bg-white/10 border-white/20 text-white">
                          <SelectValue placeholder="Select leave type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="vacation">Vacation</SelectItem>
                          <SelectItem value="sick">Sick Leave</SelectItem>
                          <SelectItem value="personal">Personal</SelectItem>
                          <SelectItem value="emergency">Emergency</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-slate-300 block mb-2">Start Date</label>
                        <Input
                          type="date"
                          value={newLeaveRequest.startDate}
                          onChange={(e) => setNewLeaveRequest({ ...newLeaveRequest, startDate: e.target.value })}
                          className="bg-white/10 border-white/20 text-white"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-slate-300 block mb-2">End Date</label>
                        <Input
                          type="date"
                          value={newLeaveRequest.endDate}
                          onChange={(e) => setNewLeaveRequest({ ...newLeaveRequest, endDate: e.target.value })}
                          className="bg-white/10 border-white/20 text-white"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-300 block mb-2">Reason</label>
                      <Textarea
                        value={newLeaveRequest.reason}
                        onChange={(e) => setNewLeaveRequest({ ...newLeaveRequest, reason: e.target.value })}
                        placeholder="Brief reason for leave request..."
                        className="bg-white/10 border-white/20 text-white"
                      />
                    </div>
                    <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                      <div className="h-4 w-4 mr-2" />
                      Submit Request
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">Leave Balance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                      <span className="text-slate-300">Vacation Days</span>
                      <span className="text-white font-medium">15 / 20</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                      <span className="text-slate-300">Sick Days</span>
                      <span className="text-white font-medium">8 / 10</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                      <span className="text-slate-300">Personal Days</span>
                      <span className="text-white font-medium">3 / 5</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Leave Request History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {leaveRequests.map((request) => (
                    <div key={request.id} className="flex justify-between items-center p-4 bg-white/5 rounded-lg">
                      <div>
                        <h3 className="text-white font-medium">{request.type}</h3>
                        <p className="text-slate-400 text-sm">
                          {formatDate(request.startDate)} - {formatDate(request.endDate)} ({request.days} days)
                        </p>
                      </div>
                      <Badge
                        variant={
                          request.status === "approved"
                            ? "default"
                            : request.status === "pending"
                              ? "secondary"
                              : "destructive"
                        }
                        className={
                          request.status === "approved"
                            ? "bg-green-600"
                            : request.status === "pending"
                              ? "bg-orange-600"
                              : "bg-red-600"
                        }
                      >
                        {request.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <User className="h-5 w-5 mr-2 text-blue-400" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-slate-300">Full Name</label>
                      <p className="text-white text-lg">
                        {employee.first_name} {employee.last_name}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-300">Email Address</label>
                      <p className="text-white">{employee.email}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-300">Employee ID</label>
                      <p className="text-white font-mono">{employee.id.slice(0, 8).toUpperCase()}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-slate-300">Position</label>
                      <p className="text-white text-lg">{employee.position}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-300">Department</label>
                      <p className="text-white">{employee.department}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-300">Hire Date</label>
                      <p className="text-white">{formatDate(employee.hire_date)}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

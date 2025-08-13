import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET() {
  try {
    const supabase = await createClient()
    const { data: salaries, error } = await supabase
      .from("salary_payments")
      .select(`
        *,
        employee:employees (
          first_name,
          last_name,
          position,
          department
        )
      `)
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching salaries:", error)
      return NextResponse.json({ error: "Failed to fetch salaries" }, { status: 500 })
    }

    return NextResponse.json(salaries)
  } catch (error) {
    console.error("Error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const formData = await request.formData()

    const paymentMonth = Number.parseInt(formData.get("payment_month") as string)
    const paymentYear = Number.parseInt(formData.get("payment_year") as string)

    // Get all employees
    const { data: employees, error: employeesError } = await supabase.from("employees").select("id, monthly_salary")

    if (employeesError) {
      console.error("Error fetching employees:", employeesError)
      return NextResponse.json({ error: "Failed to fetch employees" }, { status: 500 })
    }

    // Create salary payments for all employees
    const salaryPayments = employees.map((employee) => ({
      employee_id: employee.id,
      amount: employee.monthly_salary,
      payment_month: paymentMonth,
      payment_year: paymentYear,
      status: "pending",
      payment_date: new Date().toISOString().split("T")[0],
    }))

    const { data, error } = await supabase.from("salary_payments").insert(salaryPayments).select()

    if (error) {
      console.error("Error creating salary payments:", error)
      return NextResponse.json({ error: "Failed to process salaries" }, { status: 500 })
    }

    return NextResponse.json({ success: true, payments: data, count: data.length }, { status: 201 })
  } catch (error) {
    console.error("Error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

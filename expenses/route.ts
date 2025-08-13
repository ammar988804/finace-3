import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET() {
  try {
    const supabase = await createClient()
    const { data: expenses, error } = await supabase
      .from("guest_expenses")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching expenses:", error)
      return NextResponse.json({ error: "Failed to fetch expenses" }, { status: 500 })
    }

    return NextResponse.json({ expenses })
  } catch (error) {
    console.error("Error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const formData = await request.formData()

    const expenseData = {
      guest_name: formData.get("guest_name") as string,
      expense_type: formData.get("expense_type") as string,
      amount: Number.parseFloat(formData.get("amount") as string),
      expense_date: formData.get("expense_date") as string,
      description: (formData.get("description") as string) || "",
    }

    const { data, error } = await supabase.from("guest_expenses").insert([expenseData]).select()

    if (error) {
      console.error("Error creating expense:", error)
      return NextResponse.json({ error: "Failed to create expense" }, { status: 500 })
    }

    return NextResponse.json({ success: true, expense: data[0] }, { status: 201 })
  } catch (error) {
    console.error("Error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

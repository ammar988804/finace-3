import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET() {
  try {
    const supabase = await createClient()
    const { data: bills, error } = await supabase
      .from("office_bills")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching bills:", error)
      return NextResponse.json({ error: "Failed to fetch bills" }, { status: 500 })
    }

    return NextResponse.json({ bills })
  } catch (error) {
    console.error("Error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const formData = await request.formData()

    const billData = {
      bill_type: formData.get("bill_type") as string,
      vendor_name: formData.get("vendor_name") as string,
      amount: Number.parseFloat(formData.get("amount") as string),
      bill_date: new Date().toISOString().split("T")[0],
      due_date: formData.get("due_date") as string,
      status: "pending",
      description: (formData.get("description") as string) || "",
    }

    const { data, error } = await supabase.from("office_bills").insert([billData]).select()

    if (error) {
      console.error("Error creating bill:", error)
      return NextResponse.json({ error: "Failed to create bill" }, { status: 500 })
    }

    return NextResponse.json({ success: true, bill: data[0] }, { status: 201 })
  } catch (error) {
    console.error("Error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

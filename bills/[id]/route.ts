import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const supabase = await createClient()
    const formData = await request.formData()

    const billData = {
      vendor_name: formData.get("vendor_name") as string,
      bill_type: formData.get("bill_type") as string,
      amount: Number.parseFloat(formData.get("amount") as string),
      due_date: formData.get("due_date") as string,
      status: formData.get("status") as string,
      description: formData.get("description") as string,
    }

    const { data, error } = await supabase.from("office_bills").update(billData).eq("id", params.id).select()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ success: true, data })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update bill" }, { status: 500 })
  }
}

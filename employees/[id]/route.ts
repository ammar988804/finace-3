import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const supabase = await createClient()
    const formData = await request.formData()

    const employeeData = {
      first_name: formData.get("first_name") as string,
      last_name: formData.get("last_name") as string,
      email: formData.get("email") as string,
      position: formData.get("position") as string,
      department: formData.get("department") as string,
      monthly_salary: Number.parseFloat(formData.get("monthly_salary") as string),
    }

    const { data, error } = await supabase.from("employees").update(employeeData).eq("id", params.id).select()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ success: true, data })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update employee" }, { status: 500 })
  }
}

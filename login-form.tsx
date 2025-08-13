"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, Building2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { signIn } from "@/lib/actions"

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg font-medium rounded-lg h-[60px]"
    >
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Signing in...
        </>
      ) : (
        "Sign In"
      )}
    </Button>
  )
}

export default function LoginForm() {
  const router = useRouter()
  const [state, formAction] = useActionState(signIn, null)

  // Handle successful login by redirecting
  useEffect(() => {
    if (state?.success && state?.redirectTo) {
      router.push(state.redirectTo)
    }
  }, [state, router])

  return (
    <Card className="bg-white/10 backdrop-blur-sm border-white/20">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          <Building2 className="h-12 w-12 text-blue-400" />
        </div>
        <CardTitle className="text-2xl font-semibold text-white">Welcome Back</CardTitle>
        <p className="text-slate-300">Sign in to access your dashboard</p>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-6">
          {state?.error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-300 px-4 py-3 rounded-lg">
              {state.error}
            </div>
          )}

          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-slate-200">
                Email Address
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@company.com"
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-slate-400 focus:border-blue-400"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-slate-200">
                Password
              </label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-slate-400 focus:border-blue-400"
              />
            </div>
          </div>

          <SubmitButton />

          <div className="text-center">
            <div className="text-slate-300 text-sm bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
              <p className="mb-3 text-blue-300 font-medium">Demo Credentials:</p>
              <div className="space-y-2">
                <p>
                  <strong className="text-blue-200">Admin:</strong> admin@company.com / admin123
                </p>
                <p>
                  <strong className="text-blue-200">Manager:</strong> manager@company.com / manager123
                </p>
                <p>
                  <strong className="text-blue-200">Employee:</strong> employee@company.com / employee123
                </p>
              </div>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

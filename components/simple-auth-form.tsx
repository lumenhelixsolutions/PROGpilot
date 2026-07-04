"use client"

import { useState } from "react"
import { simpleSignInAction } from "@/app/auth/simple-actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function SimpleAuthForm() {
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(formData: FormData) {
    setError(null)
    setLoading(true)

    try {
      const result = await simpleSignInAction(formData)
      if (result?.error) {
        setError(result.error)
      }
    } catch (err) {
      setError("An error occurred during sign in")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md bg-slate-900/80 border-cyan-500/30 backdrop-blur-sm shadow-2xl shadow-cyan-500/10">
      <CardHeader className="space-y-1 text-center">
        <div className="flex items-center justify-center mb-4">
          <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
        </div>
        <CardTitle className="text-2xl font-bold text-cyan-400">ProgPilot Lite</CardTitle>
        <CardDescription className="text-slate-400">Counter-Propaganda Operations Platform</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-cyan-300">
              Email
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="admin@progpilot.com"
              required
              className="bg-slate-800 border-cyan-500/30 text-white placeholder:text-slate-500 focus:border-cyan-400"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password" className="text-cyan-300">
              Password
            </Label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="admin123"
              required
              className="bg-slate-800 border-cyan-500/30 text-white placeholder:text-slate-500 focus:border-cyan-400"
            />
          </div>

          {error && (
            <Alert variant="destructive" className="bg-red-500/10 border-red-500/50 text-red-400">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold"
          >
            {loading ? "Signing in..." : "Sign In"}
          </Button>

          <div className="text-center text-sm text-slate-400 mt-4">Demo: admin@progpilot.com / admin123</div>
        </form>
      </CardContent>
    </Card>
  )
}

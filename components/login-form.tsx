"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

interface LoginFormProps {
  khasraNo: string
  onSubmit: (name: string) => void
}

export default function LoginForm({ khasraNo, onSubmit }: LoginFormProps) {
  const [farmerName, setFarmerName] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!farmerName.trim() || !password.trim()) {
      setError("Please fill in all fields")
      return
    }
    onSubmit(farmerName)
  }

  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <Card className="w-full max-w-md p-8 shadow-lg">
        <div className="space-y-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-amber-700 mb-2">Login</h1>
            <p className="text-sm text-muted-foreground">
              Khasra No: <span className="font-semibold">{khasraNo}</span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Farmer Name</label>
              <Input
                type="text"
                placeholder="Enter your name"
                value={farmerName}
                onChange={(e) => {
                  setFarmerName(e.target.value)
                  setError("")
                }}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Password</label>
              <Input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setError("")
                }}
                className="w-full"
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <Button type="submit" className="w-full bg-amber-600 hover:bg-amber-700 text-white">
              Login
            </Button>
          </form>
        </div>
      </Card>
    </div>
  )
}

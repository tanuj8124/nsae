"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

interface KhasraInputProps {
  onSubmit: (khasraNo: string) => void
}

export default function KhasraInput({ onSubmit }: KhasraInputProps) {
  const [khasraNo, setKhasraNo] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!khasraNo.trim()) {
      setError("Please enter a valid Khasra number")
      return
    }
    onSubmit(khasraNo)
  }

  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <Card className="w-full max-w-md p-8 shadow-lg">
        <div className="space-y-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-amber-700 mb-2">NSAE Hackathon</h1>
            <p className="text-muted-foreground">Smart Agriculture Pest Detection & Control</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Khasra Number (Plot Number)</label>
              <Input
                type="text"
                placeholder="Enter your plot number"
                value={khasraNo}
                onChange={(e) => {
                  setKhasraNo(e.target.value)
                  setError("")
                }}
                className="w-full"
              />
              {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
            </div>

            <Button type="submit" className="w-full bg-amber-600 hover:bg-amber-700 text-white">
              Continue
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-center text-sm text-muted-foreground">Powered by NSAE for Smart Agriculture</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

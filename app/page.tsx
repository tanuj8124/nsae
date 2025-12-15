"use client"

import { useState } from "react"
import KhasraInput from "@/components/khasra-input"
import LoginForm from "@/components/login-form"
import Dashboard from "@/components/dashboard"

export default function Home() {
  const [step, setStep] = useState<"khasra" | "login" | "dashboard">("khasra")
  const [khasraNo, setKhasraNo] = useState<string>("")
  const [farmerName, setFarmerName] = useState<string>("")

  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {step === "khasra" && (
        <KhasraInput
          onSubmit={(khasra) => {
            setKhasraNo(khasra)
            setStep("login")
          }}
        />
      )}
      {step === "login" && (
        <LoginForm
          khasraNo={khasraNo}
          onSubmit={(name) => {
            setFarmerName(name)
            setStep("dashboard")
          }}
        />
      )}
      {step === "dashboard" && <Dashboard khasraNo={khasraNo} farmerName={farmerName} />}
    </main>
  )
}

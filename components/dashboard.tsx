"use client"

import { useState } from "react"
import MapComponent from "@/components/map-component"
import CropCycleHistory from "@/components/crop-cycle-history"
import DiseaseDetector from "@/components/disease-detector"
import OrganicMethods from "@/components/organic-methods"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface DashboardProps {
  khasraNo: string
  farmerName: string
}

export default function Dashboard({ khasraNo, farmerName }: DashboardProps) {
  const [showDiseaseDetector, setShowDiseaseDetector] = useState(false)
  const [detectedDisease, setDetectedDisease] = useState<{
    name: string
    confidence: number
    organic_methods?: string[]
  } | null>(null)

  const commonPests = [
    { id: 1, name: "Rice Stem Borer", severity: "High", affectedArea: "Damages stem and reduces yield" },
    { id: 2, name: "Brown Planthopper", severity: "High", affectedArea: "Sucks plant sap, causes hopper burn" },
    { id: 3, name: "Leaf Folder", severity: "Medium", affectedArea: "Folds leaves, reduces photosynthesis" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-amber-800 mb-2">Pest Management Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome, <span className="font-semibold text-foreground">{farmerName}</span> | Khasra No:{" "}
            <span className="font-semibold">{khasraNo}</span>
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Map Section */}
          <div className="lg:col-span-2">
            <Card className="p-4 h-full">
              <h2 className="text-xl font-bold text-foreground mb-4">Plot Map</h2>
              <MapComponent />
            </Card>
          </div>

          {/* Crop Cycle History */}
          <div>
            <Card className="p-4 h-full">
              <h2 className="text-xl font-bold text-foreground mb-4">Recent Crop Cycles</h2>
              <CropCycleHistory />
            </Card>
          </div>
        </div>

        {/* Pests Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Nearby Pest Alerts */}
          <Card className="p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">Nearby Pest Alerts</h2>
            <div className="space-y-3">
              {commonPests.map((pest) => (
                <div
                  key={pest.id}
                  className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-200"
                >
                  <div>
                    <p className="font-semibold text-foreground">{pest.name}</p>
                    <p className="text-sm text-muted-foreground">{pest.affectedArea}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${pest.severity === "High"
                      ? "bg-red-200 text-red-800"
                      : pest.severity === "Medium"
                        ? "bg-amber-200 text-amber-800"
                        : "bg-green-200 text-green-800"
                      }`}
                  >
                    {pest.severity}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          {/* Pest Detection */}
          <Card className="p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">Detect Pests</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Take a photo of your crop to detect pests and get organic pest control methods.
            </p>
            <Button
              onClick={() => setShowDiseaseDetector(!showDiseaseDetector)}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white mb-4"
            >
              {showDiseaseDetector ? "Hide" : "Open"} Camera
            </Button>
            {showDiseaseDetector && (
              <DiseaseDetector
                onDiseaseDetected={(disease) => {
                  setDetectedDisease(disease)
                }}
              />
            )}
          </Card>
        </div>

        {/* Organic Methods Section */}
        {detectedDisease && (
          <div className="mt-8">
            <OrganicMethods disease={detectedDisease} />
          </div>
        )}
      </div>
    </div>
  )
}

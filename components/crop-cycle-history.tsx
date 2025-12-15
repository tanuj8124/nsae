"use client"

import { useEffect, useState } from "react"

interface CropCycle {
  id: string
  crop: string
  season: string
  plantingDate: string
  harvestDate: string
  ndviPeak: string
  yield: number
  confidence: string
}

export default function CropCycleHistory() {
  const [cropCycles, setCropCycles] = useState<CropCycle[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCropCycles = async () => {
      try {
        setLoading(true)
        // Use the coordinates from the map (same as in map-component.tsx)
        const response = await fetch("/api/analyze-crop-cycles", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            latitude: 22.166024,
            longitude: 82.224923,
          }),
        })

        if (!response.ok) {
          throw new Error("Failed to fetch crop cycles")
        }

        const data = await response.json()
        setCropCycles(data.cropCycles || [])
      } catch (err: any) {
        console.error("Error fetching crop cycles:", err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchCropCycles()
  }, [])

  if (loading) {
    return (
      <div className="space-y-3">
        <div className="p-4 bg-gray-100 rounded-lg animate-pulse">
          <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
          <div className="h-3 bg-gray-300 rounded w-1/2"></div>
        </div>
        <div className="p-4 bg-gray-100 rounded-lg animate-pulse">
          <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
          <div className="h-3 bg-gray-300 rounded w-1/2"></div>
        </div>
        <p className="text-xs text-center text-blue-600 animate-pulse">Analyzing satellite imagery...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 rounded-lg border border-red-200">
        <p className="text-sm text-red-600">Failed to load crop cycles</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {cropCycles.slice(0, 5).map((cycle) => {
        const plantDate = new Date(cycle.plantingDate)
        const harvestDate = new Date(cycle.harvestDate)

        return (
          <div key={cycle.id} className="p-3 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center justify-between mb-1">
              <p className="font-semibold text-sm text-foreground">{cycle.crop}</p>
              <span className="text-xs px-2 py-0.5 bg-green-200 text-green-800 rounded-full">
                {cycle.season}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              {plantDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} - {harvestDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
            </p>
            <div className="flex items-center justify-between mt-2">
              <p className="text-xs font-medium text-green-700">
                Yield: {(cycle.yield / 100).toFixed(1)} Qt/acre
              </p>
              <p className="text-xs text-gray-600">
                NDVI: {cycle.ndviPeak}
              </p>
            </div>
          </div>
        )
      })}
      <div className="text-center pt-2">
        <p className="text-xs text-gray-500">
          📡 Data from Sentinel-2 satellite imagery
        </p>
      </div>
    </div>
  )
}

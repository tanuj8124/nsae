"use client"

import type React from "react"

import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Upload } from "lucide-react"

interface PestDetectorProps {
  onDiseaseDetected: (disease: { name: string; confidence: number; organic_methods?: string[] }) => void
}

export default function DiseaseDetector({ onDiseaseDetected }: PestDetectorProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [loading, setLoading] = useState(false)
  const [loadingStatus, setLoadingStatus] = useState("")
  const [captured, setCaptured] = useState(false)
  const [captureMode, setCaptureMode] = useState<"camera" | "upload" | null>(null)
  const [imageSrc, setImageSrc] = useState<string | null>(null)

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
    } catch (err) {
      console.error("Error accessing camera:", err)
    }
  }

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext("2d")
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth
        canvasRef.current.height = videoRef.current.videoHeight
        context.drawImage(videoRef.current, 0, 0)
        const dataUrl = canvasRef.current.toDataURL("image/jpeg")
        setImageSrc(dataUrl)
        setCaptured(true)
      }
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        setImageSrc(result)
        setCaptured(true)
        setCaptureMode("upload")
      }
      reader.readAsDataURL(file)
    }
  }

  const analyzePlant = async () => {
    setLoading(true)
    setLoadingStatus("Reading crop history...");

    try {
      if (!imageSrc) {
        throw new Error("No image to analyze")
      }

      // Simulate reading crop cycles
      await new Promise(resolve => setTimeout(resolve, 1000))

      setLoadingStatus("Fetching nearby pest alerts...");
      await new Promise(resolve => setTimeout(resolve, 800))

      setLoadingStatus("Analyzing crop image for pests...");

      const response = await fetch("/api/detect-disease", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ image: imageSrc }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.details || errorData.error || "Failed to analyze image")
      }

      setLoadingStatus("Processing results...")
      const data = await response.json()
      onDiseaseDetected(data)
    } catch (error: any) {
      console.error("Error analyzing plant:", error)
      alert(`Analysis failed: ${error.message || "Unknown error"}`)
    } finally {
      setLoading(false)
      setLoadingStatus("")
    }
  }

  const handleReset = () => {
    setCaptured(false)
    setCaptureMode(null)
    setImageSrc(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <Card className="p-4 bg-white">
      <div className="space-y-4">
        {!captured ? (
          <>
            {captureMode === null && (
              <div className="flex gap-2">
                <Button
                  onClick={() => {
                    setCaptureMode("camera")
                    startCamera()
                  }}
                  className="flex-1 bg-amber-600 hover:bg-amber-700 text-white"
                >
                  📷 Camera
                </Button>
                <Button
                  onClick={() => {
                    setCaptureMode("upload")
                    fileInputRef.current?.click()
                  }}
                  className="flex-1 bg-orange-600 hover:bg-orange-700 text-white"
                  variant="default"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Image
                </Button>
              </div>
            )}

            {captureMode === "camera" && (
              <>
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-64 rounded-lg bg-black object-cover"
                  onLoadedMetadata={startCamera}
                />
                <canvas ref={canvasRef} className="hidden" />
                <div className="flex gap-2">
                  <Button onClick={handleReset} variant="outline" className="flex-1 bg-transparent">
                    Back
                  </Button>
                  <Button onClick={capturePhoto} className="flex-1 bg-amber-600 hover:bg-amber-700 text-white">
                    Capture Photo
                  </Button>
                </div>
              </>
            )}
          </>
        ) : (
          <>
            <img
              src={imageSrc || "/placeholder.svg"}
              alt="Captured"
              className="w-full h-64 rounded-lg object-cover"
            />
            {loadingStatus && (
              <div className="text-center py-2">
                <p className="text-sm text-blue-600 font-medium animate-pulse">{loadingStatus}</p>
              </div>
            )}
            <div className="flex gap-2">
              <Button onClick={handleReset} variant="outline" className="flex-1 bg-transparent">
                {captureMode === "camera" ? "Retake" : "Choose Different"}
              </Button>
              <Button
                onClick={analyzePlant}
                disabled={loading}
                className="flex-1 bg-orange-600 hover:bg-orange-700 text-white"
              >
                {loading ? loadingStatus || "Analyzing..." : "Analyze for Pests"}
              </Button>
            </div>
          </>
        )}

        <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
      </div>
    </Card>
  )
}

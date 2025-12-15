"use client"

import { useEffect, useRef } from "react"

export default function MapComponent() {
  const mapContainer = useRef<HTMLDivElement>(null)
  const mapRef = useRef<any>(null)

  useEffect(() => {
    // Load Leaflet CSS dynamically
    const link = document.createElement("link")
    link.rel = "stylesheet"
    link.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"
    document.head.appendChild(link)

    // Load Leaflet JS dynamically
    const script = document.createElement("script")
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"
    script.async = true
    script.onload = () => {
      if (mapContainer.current && !mapRef.current) {
        const L = (window as any).L

        // Initialize map centered on a default location (New Delhi)
        const map = L.map(mapContainer.current).setView([22.166024, 82.224923], 18)

        // Add Satellite imagery tiles (Esri World Imagery)
        L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
          attribution: "© Esri, Maxar, Earthstar Geographics",
          maxZoom: 19,
        }).addTo(map)

        // Add a marker for the plot
        L.marker([22.166024, 82.224923]).bindPopup("Your Plot Location").addTo(map)

        mapRef.current = map
      }
    }
    document.head.appendChild(script)

    return () => {
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
      }
    }
  }, [])

  return <div ref={mapContainer} className="w-full h-96 rounded-lg border border-border bg-muted" />
}

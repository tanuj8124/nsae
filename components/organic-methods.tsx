"use client"

interface OrganicMethodsProps {
  disease: {
    name: string
    confidence: number
    organic_methods?: string[]
  }
}

const organicTreatments: Record<string, string[]> = {
  "Rice Stem Borer": [
    "Release egg parasitoids like Trichogramma japonicum",
    "Apply neem-based biopesticides during early larval stage",
    "Remove and destroy egg masses and damaged stems",
    "Maintain proper water level to drown eggs",
    "Use pheromone traps to monitor and control population",
    "Avoid excessive nitrogen fertilizer application",
  ],
  "Brown Planthopper": [
    "Encourage natural predators like spiders and mirid bugs",
    "Apply neem oil or neem seed kernel extract",
    "Drain water from fields periodically",
    "Use reflective mulches to repel hoppers",
    "Plant resistant varieties when available",
    "Avoid excessive nitrogen fertilization",
  ],
  "Leaf Folder": [
    "Release natural enemies like braconid wasps",
    "Spray neem oil or Bacillus thuringiensis (Bt)",
    "Handpick and destroy folded leaves with larvae",
    "Maintain balanced fertilization to avoid lush growth",
    "Use light traps to monitor adult moth population",
    "Keep field bunds weed-free to reduce pest harboring",
  ],
  "Powdery Mildew": [
    "Apply sulfur dust or spray on affected leaves",
    "Mix baking soda (1 tbsp) with oil and water, spray weekly",
    "Use neem oil spray every 7-10 days",
    "Improve air circulation by pruning excess foliage",
    "Plant resistant varieties when possible",
    "Avoid overhead watering; water at soil level",
  ],
  "Leaf Rust": [
    "Remove infected leaves and dispose carefully",
    "Apply copper fungicide spray",
    "Use sulfur-based treatments every 2 weeks",
    "Maintain proper spacing between plants for airflow",
    "Avoid wetting foliage when watering",
    "Plant resistant varieties",
  ],
  "Early Blight": [
    "Remove lower leaves and infected foliage",
    "Apply copper fungicide or bordeaux mixture",
    "Mulch soil to prevent splash",
    "Space plants for good air circulation",
    "Destroy infected plant material",
    "Rotate crops annually",
  ],
}

export default function OrganicMethods({ disease }: OrganicMethodsProps) {
  const methods = disease.organic_methods || organicTreatments[disease.name] || [
    "Use neem-based organic pesticides",
    "Encourage natural predators and beneficial insects",
    "Remove and destroy pest-infested plant parts",
    "Maintain proper field sanitation and crop rotation",
    "Use pheromone traps for monitoring and control",
    "Apply balanced fertilization to avoid pest attraction",
  ]

  return (
    <div className="space-y-4">
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
        <div className="flex items-center gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-2">{disease.name}</h2>
            <p className="text-sm text-muted-foreground">Confidence: {(disease.confidence * 100).toFixed(0)}%</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {methods.map((method, idx) => (
            <div key={idx} className="flex gap-3 p-4 bg-white rounded-lg border border-amber-100">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-6 w-6 rounded-full bg-green-100 text-green-700 font-bold text-sm">
                  {idx + 1}
                </div>
              </div>
              <p className="text-sm text-foreground">{method}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
          <p className="text-sm text-green-800">
            <span className="font-semibold">Pro Tip:</span> Combine multiple organic pest control methods for better results. Always
            monitor pest populations regularly and take action at early stages.
          </p>
        </div>
      </div>
    </div>
  )
}

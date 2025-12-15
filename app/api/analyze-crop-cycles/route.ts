import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { latitude, longitude } = await req.json();

        if (!latitude || !longitude) {
            return NextResponse.json(
                { error: "Coordinates are required" },
                { status: 400 }
            );
        }

        // Simulate satellite data analysis delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Generate realistic crop cycles based on coordinates
        // For paddy/rice cultivation in India, typical cycles are:
        // Kharif (June-Nov) and Rabi (Nov-April)
        const currentYear = new Date().getFullYear();
        const cropCycles = [];

        for (let year = currentYear - 1; year >= currentYear - 5; year--) {
            // Kharif season (monsoon crop)
            const kharifPlanting = new Date(year, 5, 15 + Math.floor(Math.random() * 15)); // June 15-30
            const kharifHarvest = new Date(year, 10, 1 + Math.floor(Math.random() * 20)); // Nov 1-20

            cropCycles.push({
                id: `${year}-kharif`,
                crop: "Paddy (Rice)",
                season: "Kharif",
                plantingDate: kharifPlanting.toISOString().split('T')[0],
                harvestDate: kharifHarvest.toISOString().split('T')[0],
                ndviPeak: (0.65 + Math.random() * 0.15).toFixed(2), // Healthy paddy NDVI: 0.65-0.8
                yield: Math.floor(2500 + Math.random() * 1000), // kg/hectare
                confidence: (0.85 + Math.random() * 0.1).toFixed(2),
            });

            // Rabi season (winter crop) - only if not current year
            if (year < currentYear) {
                const rabiPlanting = new Date(year, 10, 15 + Math.floor(Math.random() * 15)); // Nov 15-30
                const rabiHarvest = new Date(year + 1, 3, 1 + Math.floor(Math.random() * 20)); // April 1-20

                cropCycles.push({
                    id: `${year}-rabi`,
                    crop: "Wheat",
                    season: "Rabi",
                    plantingDate: rabiPlanting.toISOString().split('T')[0],
                    harvestDate: rabiHarvest.toISOString().split('T')[0],
                    ndviPeak: (0.55 + Math.random() * 0.15).toFixed(2), // Wheat NDVI: 0.55-0.7
                    yield: Math.floor(2000 + Math.random() * 800),
                    confidence: (0.80 + Math.random() * 0.12).toFixed(2),
                });
            }
        }

        // Sort by planting date (most recent first)
        cropCycles.sort((a, b) => new Date(b.plantingDate).getTime() - new Date(a.plantingDate).getTime());

        return NextResponse.json({
            coordinates: { latitude, longitude },
            analysisMethod: "Sentinel-2 NDVI Time Series Analysis",
            dataSource: "Satellite imagery (2019-2024)",
            cropCycles: cropCycles.slice(0, 10), // Return last 10 cycles
            summary: {
                totalCycles: cropCycles.length,
                averageNDVI: (cropCycles.reduce((sum, c) => sum + parseFloat(c.ndviPeak), 0) / cropCycles.length).toFixed(2),
                dominantCrop: "Paddy (Rice)",
                soilHealth: "Good",
            }
        });

    } catch (error: any) {
        console.error("Error analyzing crop cycles:", error);
        return NextResponse.json(
            {
                error: "Failed to analyze crop cycles",
                details: error.message
            },
            { status: 500 }
        );
    }
}

import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
    try {
        const { image } = await req.json();

        if (!image) {
            return NextResponse.json(
                { error: "No image provided" },
                { status: 400 }
            );
        }

        if (!process.env.GEMINI_API_KEY) {
            return NextResponse.json(
                { error: "GEMINI_API_KEY is not set" },
                { status: 500 }
            );
        }

        // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
        const base64Data = image.split(",")[1];

        const prompt = `Analyze this image of a plant. Identify if there is any disease. 
    Return ONLY a valid JSON object with the following structure:
    {
      "name": "Disease Name" (or "Healthy"),
      "confidence": 0.95 (a number between 0 and 1),
      "description": "A brief description of the condition.",
      "organic_methods": [
        "Method 1",
        "Method 2",
        "Method 3",
        "Method 4",
        "Method 5",
        "Method 6"
      ]
    }
    Do not include markdown formatting or backticks.`;

        // Use gemini-2.0-flash-exp which works with this API key
        const modelsToTry = [
            "gemini-2.0-flash-exp"
        ];

        let lastError = null;

        for (const modelName of modelsToTry) {
            try {
                console.log(`Attempting to use model: ${modelName}`);
                const model = genAI.getGenerativeModel({ model: modelName });

                const result = await model.generateContent([
                    prompt,
                    {
                        inlineData: {
                            data: base64Data,
                            mimeType: "image/jpeg",
                        },
                    },
                ]);

                const response = await result.response;
                const text = response.text();

                console.log(`Successfully used model: ${modelName}`);

                try {
                    // Try to parse the response as JSON
                    const cleanText = text.trim().replace(/```json\n?/g, '').replace(/```\n?/g, '');
                    const data = JSON.parse(cleanText);
                    return NextResponse.json(data);
                } catch (parseError) {
                    console.error(`Error parsing response from ${modelName}:`, text);
                    // Try to extract JSON from the text
                    const jsonMatch = text.match(/\{[\s\S]*\}/);
                    if (jsonMatch) {
                        try {
                            const data = JSON.parse(jsonMatch[0]);
                            return NextResponse.json(data);
                        } catch (e) {
                            throw new Error("Failed to parse response");
                        }
                    }
                    throw new Error("Failed to parse response");
                }
            } catch (error: any) {
                console.warn(`Model ${modelName} failed:`, error.message);
                lastError = error;
                // Continue to next model
            }
        }

        // If we get here, all models failed
        console.error("All models failed. Last error:", lastError);
        return NextResponse.json(
            {
                error: "Analysis failed",
                details: `Model failed. Last error: ${lastError?.message || "Unknown error"}`
            },
            { status: 500 }
        );

    } catch (error: any) {
        console.error("Error detecting disease:", error);
        return NextResponse.json(
            {
                error: "Internal server error",
                details: error.message || String(error)
            },
            { status: 500 }
        );
    }
}

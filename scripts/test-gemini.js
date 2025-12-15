const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require("fs");
const path = require("path");

async function main() {
    try {
        // Read .env.local manually
        const envPath = path.join(__dirname, "..", ".env.local");
        const envContent = fs.readFileSync(envPath, "utf8");
        const match = envContent.match(/GEMINI_API_KEY=(.*)/);

        if (!match) {
            console.error("Could not find GEMINI_API_KEY in .env.local");
            return;
        }

        const apiKey = match[1].trim();
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        console.log("Testing API key with gemini-1.5-flash...");

        try {
            // Just try to generate something simple to see if it works
            const result = await model.generateContent("Hello");
            console.log("Success! Response:", result.response.text());
        } catch (e) {
            console.error("Failed with gemini-1.5-flash:", e.message);
        }

        // List models is not directly exposed in the SDK easily in a way that helps without authentication sometimes, 
        // but let's try to just use the model that works.
        // Actually, let's try a few common model names.

        const modelsToTry = ["gemini-1.5-flash", "gemini-1.5-flash-001", "gemini-1.5-pro", "gemini-pro-vision"];

        for (const modelName of modelsToTry) {
            console.log(`\nTesting ${modelName}...`);
            try {
                const m = genAI.getGenerativeModel({ model: modelName });
                const r = await m.generateContent("Test");
                console.log(`✅ ${modelName} is working.`);
            } catch (e) {
                console.log(`❌ ${modelName} failed: ${e.message}`);
            }
        }

    } catch (error) {
        console.error("Error:", error);
    }
}

main();

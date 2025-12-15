const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require("fs");
const path = require("path");

async function main() {
    try {
        const envPath = path.join(__dirname, "..", ".env.local");
        const envContent = fs.readFileSync(envPath, "utf8");
        const match = envContent.match(/GEMINI_API_KEY=(.*)/);

        if (!match) {
            console.error("Could not find GEMINI_API_KEY");
            return;
        }

        const apiKey = match[1].trim();
        // console.log("API Key found (starts with):", apiKey.substring(0, 5));

        const genAI = new GoogleGenerativeAI(apiKey);

        // Try gemini-1.5-flash
        try {
            const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
            await model.generateContent("Test");
            console.log("SUCCESS: gemini-1.5-flash");
        } catch (e) {
            console.log("FAIL: gemini-1.5-flash - " + e.message.split('\n')[0]);
        }

        // Try gemini-pro
        try {
            const model = genAI.getGenerativeModel({ model: "gemini-pro" });
            await model.generateContent("Test");
            console.log("SUCCESS: gemini-pro");
        } catch (e) {
            console.log("FAIL: gemini-pro - " + e.message.split('\n')[0]);
        }

    } catch (error) {
        console.error("Fatal Error:", error);
    }
}

main();

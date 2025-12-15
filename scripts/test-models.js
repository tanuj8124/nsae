const { GoogleGenerativeAI } = require("@google/generative-ai");

async function main() {
    const apiKey = "AIzaSyBEDbhOeRqr-EmsKi7eZ_dIVSnPNfu1leg";
    const genAI = new GoogleGenerativeAI(apiKey);

    console.log("Testing available models...\n");

    const modelsToTest = [
        "gemini-pro",
        "gemini-1.0-pro",
        "gemini-1.5-flash",
        "gemini-1.5-pro",
        "gemini-1.5-flash-latest",
        "gemini-2.0-flash-exp"
    ];

    for (const modelName of modelsToTest) {
        try {
            console.log(`Testing ${modelName}...`);
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("Hello");
            const text = await result.response.text();
            console.log(`✅ ${modelName} WORKS - Response: ${text.substring(0, 50)}...\n`);
        } catch (error) {
            console.log(`❌ ${modelName} FAILED - ${error.message.split('\n')[0]}\n`);
        }
    }
}

main();

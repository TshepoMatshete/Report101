// backend/ai/gemini.js
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

exports.analyzeReport = async (description) => {
  if (!GEMINI_API_KEY) {
    console.error("❌ GEMINI_API_KEY is not set");
    return {
      type: "Other",
      severity: 5,
      summary: description,
    };
  }

  try {
    const model = "gemini-2.5-flash"; // Try "gemini-1.5-pro" for better accuracy
    const prompt = `
Classify the following infrastructure issue into one of these categories:
- Pothole
- Water leak
- Power outage
- Sanitation
- Broken traffic light
- Other

Assign a severity score from 1 (low) to 10 (critical) based on these guidelines:
- Pothole: 7-8 (higher if causing significant disruption)
- Water leak: 8-9 (higher for flooding)
- Power outage: 7-8 (higher for widespread or prolonged outages)
- Sanitation: 3-4 (higher if health hazard)
- Broken traffic light: 5-6 (higher if major intersection)
- Other: 5-7 (based on impact; use 5 for vague or unclear issues)
- Empty description: 5 (default for no information)

Provide a short one-line summary.
Issue description: "${description}"
Return as JSON: { "type": ..., "severity": ..., "summary": ... }

// 
`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`;
    console.log("📡 Sending request to:", url); // Debug: Log URL (without key)

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("❌ API response error:", response.status, response.statusText, errorText);
      throw new Error(`API error: ${response.status} - ${response.statusText}`);
    }

    const data = await response.json();
    console.log("📡 Raw API response:", JSON.stringify(data, null, 2)); // Debug: Log full response

    const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!generatedText) {
      throw new Error("No generated content in response");
    }

    let aiOutput;
    try {
      // Remove markdown code fences if present
      const cleanedText = generatedText.replace(/```json\n|\n```/g, '').trim();
      console.log("📡 Cleaned response text:", cleanedText); // Debug: Log cleaned text
      aiOutput = JSON.parse(cleanedText);
    } catch (parseErr) {
      console.error("❌ Failed to parse AI response as JSON:", parseErr);
      throw new Error("Invalid JSON in AI response");
    }

    return {
      type: aiOutput.type || "Other",
      severity: Math.max(1, Math.min(10, aiOutput.severity || 5)), // Clamp to 1-10
      summary: aiOutput.summary || description,
    };
  } catch (err) {
    console.error("❌ Gemini API error:", err.message);
    return {
      type: "Other",
      severity: 5,
      summary: description,
    };
  }
};
// server/ai/testGemini.js
require("dotenv").config();
const { analyzeReport } = require("./gemini");

(async () => {
  const testCases = [
    {
      description: "There is a large pothole on Main Street causing traffic disruptions.",
    //   expectedType: "Pothole",
    //   expectedSeverity: 8,
    },
    {
      description: "Water is leaking from a pipe on Elm Street, flooding the area.",
    //   expectedType: "Water leak",
    //   expectedSeverity: 9,
    },
    {
      description: "No electricity in the downtown area since morning.",
    //   expectedType: "Power outage",
    //   expectedSeverity: 8,
    },
    {
      description: "Garbage piling up on Oak Avenue, causing a stench.",
    //   expectedType: "Sanitation",
    //   expectedSeverity: 4,
    },
    {
      description: "Traffic light at 5th and Pine is not working.",
      expectedType: "Broken traffic light",
      expectedSeverity: 6,
    },
    {
      description: "A fallen tree is blocking the road.",
      expectedType: "Other",
      expectedSeverity: 7,
    },
    {
      description: "", // Edge case: empty description
      expectedType: "Other",
      expectedSeverity: 5,
    },
    {
      description: "Something is wrong on the street.", // Edge case: vague description
      expectedType: "Other",
      expectedSeverity: 5,
    },
  ];

  for (const test of testCases) {
    console.log(`Testing description: "${test.description}"`);
    const result = await analyzeReport(test.description);
    console.log("AI Analysis Result:", result);
    console.log(
      `Type Pass: ${result.type === test.expectedType ? "✅" : "❌"} (Expected: ${test.expectedType})`
    );
    console.log(
      `Severity Pass: ${result.severity === test.expectedSeverity ? "✅" : "❌"} (Expected: ${test.expectedSeverity})`
    );
    console.log("---");
  }
})();
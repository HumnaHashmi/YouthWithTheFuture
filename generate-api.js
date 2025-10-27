// generate-api.js
import path from "path";
import fs from "fs";
import { generateApi } from "swagger-typescript-api";

(async () => {
  try {
    const inputPath = path.resolve(process.cwd(), "./swagger.json");
    const outputDir = path.resolve(process.cwd(), "./src/api");

    if (!fs.existsSync(inputPath)) {
      console.error("❌ swagger.json not found at:", inputPath);
      process.exit(1);
    }

    // Ensure output folder exists
    fs.mkdirSync(outputDir, { recursive: true });

    await generateApi({
      name: "appApi.generated.js",    // generated filename
      input: inputPath,
      output: outputDir,
      httpClientType: "fetch",        // fetch (works in RN), or "axios"
      defaultResponseAsSuccess: true,
      generateClient: true,
      toJS: true,                     // generate JavaScript (not TypeScript)
    });

    console.log("✅ API client generated at:", path.join(outputDir, "appApi.generated.js"));
  } catch (err) {
    console.error("❌ generation failed:", err);
    process.exit(1);
  }
})();

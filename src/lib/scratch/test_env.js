console.log("--- Injected Process Environment Keys ---");
for (const key in process.env) {
  if (key.includes("API") || key.includes("GEMINI") || key.includes("KEY") || key.includes("FIREBASE") || key.includes("VITE")) {
    console.log(`${key}: ${process.env[key]}`);
  }
}

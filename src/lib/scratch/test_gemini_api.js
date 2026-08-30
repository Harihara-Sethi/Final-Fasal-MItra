const apiKey = "AIzaSyD27YPFnmRlGrfTzH6LxGohFO5hHQ6eyCs";
const model = "gemini-2.0-flash";
const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

async function test() {
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: "What is the price of cotton in Maharashtra today?" }]
          }
        ],
        tools: [
          {
            google_search: {}
          }
        ]
      })
    });
    console.log("Status:", response.status);
    const json = await response.json();
    console.log("Response Body:", JSON.stringify(json, null, 2));
  } catch (err) {
    console.error("Fetch Error:", err);
  }
}

test();

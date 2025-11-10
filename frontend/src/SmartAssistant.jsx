import { useState } from "react";

// 🔹 Convert natural language dates into ISO format
function parseDateFromText(text) {
  const today = new Date();
  const lower = text.toLowerCase();

  if (lower.includes("today")) return today.toISOString().split("T")[0];
  if (lower.includes("yesterday")) {
    const y = new Date(today);
    y.setDate(y.getDate() - 1);
    return y.toISOString().split("T")[0];
  }
  return today.toISOString().split("T")[0];
}

export default function SmartAssistant({ onSuggestion }) {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!prompt.trim()) return;
    setLoading(true);

    try {
      const key = import.meta.env.VITE_OPENROUTER_KEY;
      if (!key) {
        alert("⚠️ OpenRouter key not found. Check your .env file and restart Vite.");
        setLoading(false);
        return;
      }

      // 🔹 Send request to OpenRouter
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${key}`,
          "HTTP-Referer": window.location.origin,
          "X-Title": "Personal Budget Tracker",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-3.5-turbo",
          messages: [
            {
              role: "system",
              content: `
              You are a finance assistant for a budgeting app.
              When the user gives a message, extract each transaction as JSON.
              Rules:
              - If they mention buying/spending/paying → type = "expense"
              - If they mention receiving/salary/income → type = "income"
              - Always respond with ONLY JSON or a JSON array. No text or markdown.
              Example inputs and outputs:
              "I bought groceries for 300 today" →
              {"type": "expense", "category": "Food", "amount": 300, "note": "groceries today"}

              "I took a cab for 150 and earned 500 salary" →
              [
                {"type": "expense", "category": "Transport", "amount": 150, "note": "cab ride"},
                {"type": "income", "category": "Salary", "amount": 500, "note": "salary received"}
              ]
              `,
            },
            { role: "user", content: prompt },
          ],
        }),
      });

      console.log("Response status:", res.status);
      const raw = await res.text();
      console.log("Raw response:", raw);

      if (!res.ok) throw new Error(`OpenRouter error: ${res.status}`);

      // 🔹 Extract the inner JSON message from LLM response
      const responseJSON = JSON.parse(raw);
      const content = responseJSON.choices?.[0]?.message?.content?.trim() || "";

      // 🔹 Clean and safely parse JSON output
      const cleaned = content.replace(/```json|```/g, "").trim();
      let parsedData = [];

      try {
        if (cleaned.startsWith("[")) {
          parsedData = JSON.parse(cleaned);
        } else if (cleaned.includes("},") && !cleaned.startsWith("{")) {
          parsedData = JSON.parse(`[${cleaned}]`);
        } else {
          parsedData = [JSON.parse(cleaned)];
        }
      } catch (e) {
        console.error("JSON parsing failed:", e, cleaned);
        alert("⚠️ Could not parse AI response. Try rephrasing your input.");
        return;
      }

      // 🔹 Add date inference and send transactions back
      for (const item of parsedData) {
        if (item.type && item.category && item.amount) {
          item.date = parseDateFromText(prompt);
          onSuggestion(item);
        }
      }

      alert(`✅ Added ${parsedData.length} transaction${parsedData.length > 1 ? "s" : ""} automatically!`);

    } catch (err) {
      console.error("AI Assistant error:", err);
      alert("❌ AI Assistant failed. Please check your API key or try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="input-group my-3 shadow-sm">
      <input
        type="text"
        className="form-control"
        placeholder='Try: "I spent ₹350 on cab, ₹25 on breakfast today"'
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />
      <button
        className="btn btn-outline-primary"
        onClick={handleAsk}
        disabled={loading}
      >
        {loading ? "💭 Thinking..." : "💬 Ask AI"}
      </button>
    </div>
  );
}

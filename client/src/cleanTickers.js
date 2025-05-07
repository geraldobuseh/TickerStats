// src/cleanTickers.js
// ------------- AI “Auto‑Clean” helper -------------
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.REACT_APP_OPENAI_API_KEY,   // put this in .env
  dangerouslyAllowBrowser: true,
});

/**
 * Turn arbitrary company names / messy symbols into the exact format
 * (TSLA, MSFT).  Returns the cleaned string or throws on error.
 */
export async function cleanTickers(rawInput) {
  const systemPrompt =
    `You are a terse data‑cleaning assistant.\n` +
    `TASK: Return ONLY a list of valid US stock ticker symbols, ` +
    `uppercase, comma‑separated, wrapped in parentheses.\n` +
    `If a name can’t be mapped with high confidence, omit it.\n` +
    `If a ticker is already valid, give back the exact same ticker.\n` +
    `Do not add explanations, line breaks or extra text.`;

  // Few‑shot examples make the mapping far more reliable
  const shots = [
    ["Tesla, microsoft", "TSLA, MSFT"],
    ["apple  alphabet inc,  amazon", "AAPL, GOOGL, AMZN"],
    ["Nvidia corp,Meta platforms", "NVDA, META"],
    ["AAPL, MSFT", "AAPL, MSFT"],
    ["hersheys chocolate, FACEBOOK", "HSY, META"],
  ];

  const messages = [
    { role: "system", content: systemPrompt },
    ...shots.flatMap(([u, a]) => [
      { role: "user", content: u },
      { role: "assistant", content: a },
    ]),
    { role: "user", content: rawInput },
  ];

  const resp = await openai.chat.completions.create({
    model: "gpt-4o-mini",          // fast & currently the lowest‑cost model
    messages,
    max_tokens: 20,
    temperature: 0,
  });

  // Trim any stray whitespace/quotes just in case
  return resp.choices[0].message.content.trim().replace(/["'\n]/g, "");
}

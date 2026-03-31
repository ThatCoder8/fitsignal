import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export default async function handler(req, res) {
  const { situation, impression } = req.body;
  
  const prompt = `
You are a modern stylist using social psychology principles.

Input:
- Situation: ${situation}
- Desired impression: ${impression}

Output:
1. Outfit suggestion (specific, simple)
2. 3 key elements (color, fit, style)
3. Why it works (psychology)
`;

  try {
    const completion = await openai.chat.completions.create({
      model:"gpt-4o-mini",
      messages:[{role:"user", content:prompt}]
    });

    res.status(200).json({ result: completion.choices[0].message.content });
  } catch(err) {
    console.error(err);
    res.status(500).json({ result:"Error generating outfit" });
  }
}
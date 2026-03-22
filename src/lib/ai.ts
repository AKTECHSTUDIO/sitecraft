// ============================================================
// AI content generation using Anthropic Claude
// ============================================================
import Anthropic from "@anthropic-ai/sdk";
import { SiteContent } from "@/types";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

const SYSTEM_PROMPT = `You are an expert website copywriter and web designer. 
Given a business description, generate compelling website content in JSON format.
Always respond with ONLY valid JSON, no markdown, no explanation.
Generate realistic, professional, and engaging content.
For images in gallery, use descriptive placeholder strings like "professional-service-1", "team-photo", etc.
Make content specific to the business type and location mentioned.`;

export async function generateSiteContent(prompt: string): Promise<SiteContent> {
  const userMessage = `Generate complete website content for this business: "${prompt}"

Return a JSON object matching this exact structure:
{
  "businessName": "string",
  "tagline": "string (catchy 5-8 word tagline)",
  "primaryColor": "hex color code that fits the business",
  "secondaryColor": "hex color code complementary to primary",
  "fontStyle": "modern" | "classic" | "playful",
  "hero": {
    "headline": "string (compelling H1, 4-8 words)",
    "subheadline": "string (supporting text, 10-20 words)",
    "ctaText": "string (call to action button, 2-4 words)"
  },
  "about": {
    "title": "string",
    "description": "string (2-3 sentences about the business)",
    "highlights": ["string", "string", "string"] (3 key selling points)
  },
  "services": {
    "title": "string",
    "subtitle": "string",
    "items": [
      { "name": "string", "description": "string", "price": "string (optional)", "icon": "string (emoji)" },
      ... (4-6 services)
    ]
  },
  "gallery": {
    "title": "string",
    "subtitle": "string",
    "images": [
      { "url": "placeholder-description", "caption": "string" },
      ... (6 images)
    ]
  },
  "contact": {
    "title": "string",
    "address": "string (realistic address for the location mentioned)",
    "phone": "string",
    "email": "string",
    "hours": "string"
  }
}`;

  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 2000,
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: userMessage }],
  });

  const textContent = message.content.find((c) => c.type === "text");
  if (!textContent || textContent.type !== "text") {
    throw new Error("No text content in AI response");
  }

  // Parse and validate JSON response
  let content: SiteContent;
  try {
    content = JSON.parse(textContent.text);
  } catch {
    // Try to extract JSON if there's surrounding text
    const jsonMatch = textContent.text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("Could not parse AI response as JSON");
    content = JSON.parse(jsonMatch[0]);
  }

  return content;
}

import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  const client = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY ?? "missing",
    defaultHeaders: {
      "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
      "X-Title": "Storista - Bedtime Story Generator",
    },
  });
  const { childName, childAge, theme, events } = await req.json();

  if (!childName || !childAge || !theme || !events) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }

  if (!process.env.OPENROUTER_API_KEY) {
    return NextResponse.json(
      { error: "OpenRouter API key is not configured. Please add OPENROUTER_API_KEY to your .env.local file." },
      { status: 500 }
    );
  }

  const systemPrompt = `You are a warm, imaginative storyteller who specializes in creating personalized bedtime stories for children.
Your stories are age-appropriate, engaging, and always have a gentle, comforting ending that helps children drift off to sleep.
Write in a flowing, narrative style — vivid but never scary (even for horror themes, keep it playfully spooky, not frightening).
Keep stories between 300-500 words. Use the child's name naturally throughout.`;

  const userPrompt = `Create a ${theme.toLowerCase()} bedtime story for a ${childAge}-year-old child named ${childName}.

Here are the events from ${childName}'s day that should be woven into the story:
${events}

Requirements:
- The story should be a ${theme} story (${getThemeGuidance(theme)})
- Make ${childName} the hero of the story
- Incorporate the day's events creatively into the plot
- End the story with ${childName} falling peacefully to sleep
- Keep it age-appropriate for a ${childAge}-year-old
- Use a warm, cozy, bedtime tone throughout`;

  const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
    { role: "system", content: systemPrompt },
    { role: "user", content: userPrompt },
  ];

  let story: string | null = null;
  let lastError = "";
  const MAX_ATTEMPTS = 3;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const completion = await client.chat.completions.create({
        model: "openai/gpt-oss-120b:free",
        messages,
        max_tokens: 700,
        temperature: 0.85,
      });
      story = completion.choices[0]?.message?.content ?? null;
      if (story) break;
      lastError = "The model returned an empty response.";
    } catch (err: unknown) {
      lastError = err instanceof Error ? err.message : "OpenRouter request failed.";
    }

    if (attempt < MAX_ATTEMPTS) {
      await new Promise((r) => setTimeout(r, attempt * 1000));
    }
  }

  if (!story) {
    return NextResponse.json(
      { error: `${lastError} Please try again in a moment.` },
      { status: 502 }
    );
  }

  return NextResponse.json({ story });
}

function getThemeGuidance(theme: string): string {
  switch (theme) {
    case "Horror":
      return "playfully spooky with friendly monsters and funny scares, never truly frightening";
    case "Comedy":
      return "funny and lighthearted with silly characters and amusing situations";
    case "Sci-Fi":
      return "adventurous with spaceships, friendly aliens, and futuristic gadgets";
    case "Fantasy":
      return "magical with wizards, dragons, enchanted forests, and wondrous creatures";
    default:
      return "imaginative and fun";
  }
}

import { NextRequest, NextResponse } from "next/server";


let lastRequestTime = 0;
const MIN_DELAY = 2000; 

export async function POST(req: NextRequest) {
  const now = Date.now();

  
  if (now - lastRequestTime < MIN_DELAY) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment." },
      { status: 429 }
    );
  }

  lastRequestTime = now;

  try {
    const body = await req.json();
    const prompt = body?.prompt?.trim();

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "Missing API key" },
        { status: 500 }
      );
    }

  
    let response;
    let retries = 2;

    while (retries >= 0) {
      response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [{ text: prompt }],
              },
            ],
          }),
        }
      );

      
      if (response.ok) break;

      
      if (response.status === 429 && retries > 0) {
        await new Promise((res) => setTimeout(res, 1500));
        retries--;
        continue;
      }

      
      const errorText = await response.text();
      return NextResponse.json(
        { error: "Gemini API failed", details: errorText },
        { status: response.status }
      );
    }

    const data = await response.json();

    const result =
      data?.candidates?.[0]?.content?.parts?.[0]?.text;

    return NextResponse.json({
      result: result || "No response from Gemini",
    });

  } catch (error) {
    console.error("Gemini API Error:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
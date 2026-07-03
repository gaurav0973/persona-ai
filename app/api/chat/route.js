import { client } from "@/lib/openai";
import { getPersona, getSystemPrompt } from "@/lib/persona";
import { searchYoutubeForPersona } from "@/lib/youtube";

export async function POST(request) {
  try {

    //1. get message and persona from the website
    const { message, persona: personaId } = await request.json();
    if (!message?.trim()) {
      return Response.json(
        { success: false, message: "Message is required." },
        { status: 400 },
      );
    }
    const persona = getPersona(personaId);
    if (!persona) {
      return Response.json(
        { success: false, message: "Invalid persona selected." },
        { status: 400 },
      );
    }

    // 2. get the system prompt for that persona
    const systemPrompt = getSystemPrompt(personaId);

    // 3. staore the initial message 
    const messages = [
      { role: "system", content: systemPrompt },
      { role: "user", content: message },
    ];
    let recommendedVideos = [];
    while (true) {

      // 3. make the LLM call
      const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages,
      });

      // 4. this is => string formate => parsse it 
      const rawResult = response.choices[0].message.content;
      let result;
      try {
        result = JSON.parse(rawResult);
      } catch {
        return Response.json(
          { success: false, message: "Invalid JSON returned by the model." },
          { status: 500 },
        );
      }
      
      // If action = answer => directly give the answer
      if (result.action === "ANSWER") {
        return Response.json({
          success: true,
          answer: result.text,
          videos: recommendedVideos,
          persona: personaId,
        });
      }

      // if actiion => search youtube => call youtube api to search relevent channel from thaat youtube channel
      if (result.action === "SEARCH_YOUTUBE") {
        const videos = await searchYoutubeForPersona(personaId, result.query);
        // store recommended videos in an array
        recommendedVideos = videos;
        // pushh into the message and again call for the funnction
        messages.push({
          role: "system",
          content: `These are the YouTube videos found: ${JSON.stringify(videos)}
Answer the user's question naturally in persona voice.
Do NOT include video URLs, markdown links, or numbered video lists in your text — the UI renders the videos separately.
Keep your text to a short intro (1–2 sentences) only.`,
        });
        
        //  why continie => video retched => again call the llm for the responce
        continue;
      }

      return Response.json(
        { success: false, message: "Unknown action returned by model." },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error(error);
    return Response.json(
      { success: false, message: "Something went wrong." },
      { status: 500 },
    );
  }
}

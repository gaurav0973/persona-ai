async function searchYoutubeChannel(query, channelId) {
  const url =
    `https://www.googleapis.com/youtube/v3/search` +
    `?part=snippet` +
    `&channelId=${channelId}` +
    `&q=${encodeURIComponent(query)}` +
    `&type=video` +
    `&maxResults=5` +
    `&key=${process.env.YOUTUBE_API_KEY}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to fetch YouTube videos");
  }
  const data = await response.json();
  return data.items.map((video) => ({
    title: video.snippet.title,
    videoId: video.id.videoId,
    url: `https://www.youtube.com/watch?v=${video.id.videoId}`,
  }));
}

export async function searchYoutubePiyush(query) {
  return searchYoutubeChannel(query, process.env.PIYUSH_CHANNEL_ID);
}

export async function searchYoutubeHitesh(query) {
  return searchYoutubeChannel(query, process.env.HITESH_CHANNEL_ID);
}

export async function searchYoutubeForPersona(personaId, query) {
  if (personaId === "piyush") {
    return searchYoutubePiyush(query);
  }

  if (personaId === "hitesh") {
    return searchYoutubeHitesh(query);
  }

  throw new Error(`Unknown persona: ${personaId}`);
}

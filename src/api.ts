const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

export async function getHealth() {
  const r = await fetch(`${API_BASE_URL}/health`);
  if (!r.ok) throw new Error(`Health failed: ${r.status}`);
  return r.json();
}

export async function getHashtagIdeas(topic: string) {
  const url = new URL(`${API_BASE_URL}/tools/hashtag-ideas`);
  url.searchParams.set("topic", topic);
  const r = await fetch(url.toString());
  if (!r.ok) throw new Error(`Hashtag ideas failed: ${r.status}`);
  return r.json();
}

export async function getHookGenerator(niche: string) {
  const url = new URL(`${API_BASE_URL}/tools/hook-generator`);
  url.searchParams.set("niche", niche);
  const r = await fetch(url.toString());
  if (!r.ok) throw new Error(`Hook generator failed: ${r.status}`);
  return r.json();
}

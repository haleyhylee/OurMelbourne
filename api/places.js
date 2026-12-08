// OurMelbourne: 구글 장소 API 중계 서버 (Vercel 함수)
// API 키는 Vercel 환경변수 GOOGLE_MAPS_API_KEY 에만 있어요. 브라우저에는 절대 안 보내요.
//   ?action=search&q=...                 장소 검색 (장소 추가할 때)
//   ?action=info&q=...&lat=..&lng=..     사진 이름 + 영업시간 (사람들이 추가한 장소)
//   ?action=photo&name=places/.../photos/...   사진 (구글 사진 주소로 넘겨줘요)

const ALLOWED = ["https://haleyhylee.github.io", "https://ourmelbourne.vercel.app"];
const MELB = { minLat: -38.75, maxLat: -37.45, minLng: 143.8, maxLng: 145.75 };
const PHOTO_NAME = /^places\/[\w-]+\/photos\/[\w-]+$/;

function originOf(req) {
  const o = req.headers.origin;
  if (o) return o;
  try { return new URL(req.headers.referer || "").origin; } catch { return ""; }
}

async function google(path, key, body, mask) {
  const res = await fetch(`https://places.googleapis.com/v1/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Goog-Api-Key": key, "X-Goog-FieldMask": mask },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error(`google ${res.status}`);
  return res.json();
}

module.exports = async (req, res) => {
  const origin = originOf(req);
  if (ALLOWED.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "GET") return res.status(405).json({ error: "method" });
  // 우리 사이트에서 온 요청만 받아요
  if (!ALLOWED.includes(origin)) return res.status(403).json({ error: "origin" });

  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) return res.status(503).json({ error: "not configured" });

  const { action = "", q = "", name = "" } = req.query;
  const lat = Number(req.query.lat), lng = Number(req.query.lng);
  const query = String(q).slice(0, 200).trim();

  try {
    if (action === "search") {
      if (!query) return res.status(400).json({ error: "q" });
      const data = await google("places:searchText", key, {
        textQuery: query, maxResultCount: 5,
        locationBias: { circle: { center: { latitude: -37.8136, longitude: 144.9631 }, radius: 30000 } }
      }, "places.displayName,places.formattedAddress,places.location");
      const out = (data.places || []).map(p => ({
        name: p.displayName?.text || query, address: p.formattedAddress || "",
        lat: p.location?.latitude, lng: p.location?.longitude
      }));
      res.setHeader("Cache-Control", "public, s-maxage=3600");
      return res.status(200).json(out);
    }

    if (action === "info") {
      const inMelb = lat >= MELB.minLat && lat <= MELB.maxLat && lng >= MELB.minLng && lng <= MELB.maxLng;
      if (!query || !inMelb) return res.status(400).json({ error: "params" });
      const data = await google("places:searchText", key, {
        textQuery: query, maxResultCount: 1,
        locationBias: { circle: { center: { latitude: lat, longitude: lng }, radius: 300 } }
      }, "places.photos,places.regularOpeningHours");
      const p = (data.places || [])[0] || {};
      const photo = p.photos?.[0], author = photo?.authorAttributions?.[0];
      res.setHeader("Cache-Control", "public, s-maxage=86400");
      return res.status(200).json({
        photo: photo ? photo.name : null,
        author: author?.displayName || "",
        authorUri: author?.uri || "",
        hours: p.regularOpeningHours ? { periods: p.regularOpeningHours.periods || [] } : null
      });
    }

    if (action === "photo") {
      if (!PHOTO_NAME.test(String(name))) return res.status(400).json({ error: "name" });
      // 사진 주소만 받아서 그쪽으로 넘겨요 (키가 들어간 주소는 브라우저에 안 가요)
      const r = await fetch(`https://places.googleapis.com/v1/${name}/media?maxWidthPx=800&skipHttpRedirect=true`, {
        headers: { "X-Goog-Api-Key": key }
      });
      if (!r.ok) throw new Error(`google ${r.status}`);
      const { photoUri } = await r.json();
      if (!photoUri) return res.status(404).end();
      res.setHeader("Cache-Control", "public, s-maxage=86400");
      res.setHeader("Location", photoUri);
      return res.status(302).end();
    }

    return res.status(400).json({ error: "action" });
  } catch (err) {
    return res.status(502).json({ error: "upstream" });
  }
};

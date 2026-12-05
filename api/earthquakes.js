export default async function handler(req, res) {
  res.setHeader("Cache-Control", "s-maxage=10, stale-while-revalidate=20");

  if (req.method !== "GET") {
    return res.status(405).json({ error: "Yalnızca GET desteklenir." });
  }

  const url = "https://servisnet.afad.gov.tr/apigateway/deprem/apiv2/event/filter?limit=8&orderby=timedesc&format=json";

  try {
    const response = await fetch(url);

    if (!response.ok) {
      return res.status(502).json({
        error: "AFAD servisi yanıt vermedi.",
        upstreamStatus: response.status
      });
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      return res.status(502).json({
        error: "AFAD verisi beklenen biçimde değil."
      });
    }

    return res.status(200).json(data);
  } catch (error) {
    return res.status(502).json({
      error: "AFAD deprem verisine ulaşılamadı.",
      detail: error.message
    });
  }
}

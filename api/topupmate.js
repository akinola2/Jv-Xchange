export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  try {
    const endpoint = req.query.endpoint;
    const { endpoint: _, ...payload } = req.body || {};
    const response = await fetch(`https://connect.topupmate.com/api/${endpoint}`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.TOPUPMATE_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    return res.status(response.status).json(data);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

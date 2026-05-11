import fetch from 'node-fetch';

export default async function handler(req, res) {
    // CORS Headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') return res.status(200).end();
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

    const { image } = req.body;

    try {
        // NAYA VALID URL YAHAN HAI
        const response = await fetch("https://fal.run/fal-ai/face-restoration", {
            method: "POST",
            headers: {
                "Authorization": `Key ${process.env.FAL_KEY}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ 
                image_url: image 
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            console.error("FAL Error:", data);
            return res.status(response.status).json({ error: data.message || data.detail || 'FAL AI Error' });
        }

        return res.status(200).json(data);

    } catch (error) {
        return res.status(500).json({ error: "Server Error: " + error.message });
    }
}


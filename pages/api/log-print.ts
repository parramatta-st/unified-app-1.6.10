import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req:NextApiRequest, res:NextApiResponse){
  if (req.method !== 'POST') return res.status(405).end();
  try {
    const url = process.env.PRINT_LOG_WEBHOOK_URL;
    if (!url) return res.status(501).json({ ok:false, error:'PRINT_LOG_WEBHOOK_URL missing' });
    const r = await fetch(url, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(req.body || {}) });
    const j = await r.json().catch(()=>({ ok:true }));
    res.status(200).json({ ok:true, status:r.status, result: JSON.stringify(j) });
  } catch (e:any) {
    res.status(500).json({ ok:false, error: e?.message || 'log failed' });
  }
}

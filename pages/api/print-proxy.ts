import type { NextApiRequest, NextApiResponse } from 'next';

const PRINT_URL = process.env.PRINT_API_URL || '';
const TOKEN = process.env.PRINT_API_TOKEN || '';
const TIMEOUT = parseInt(process.env.PRINT_PROXY_TIMEOUT_MS || '15000', 10);

async function withTimeout<T>(p:Promise<T>, ms:number){
  return await Promise.race([
    p,
    new Promise<T>((_,rej)=>setTimeout(()=>rej(new Error('timeout')), ms)) as any
  ]);
}

export default async function handler(req:NextApiRequest, res:NextApiResponse){
  const action = (req.query.action as string) || '';
  if (!PRINT_URL) return res.status(503).json({ ok:false, error:'PRINT_API_URL missing' });

  try {
    if (action === 'health') {
      const r = await withTimeout(fetch(`${PRINT_URL}/api/health`, { headers: {'X-PRINT-TOKEN': TOKEN} }), TIMEOUT);
      const j = await r.json();
      return res.status(200).json(j);
    }

    if (action === 'catalog') {
      const r = await withTimeout(fetch(`${PRINT_URL}/api/catalog`, { headers: {'X-PRINT-TOKEN': TOKEN} }), TIMEOUT);
      const j = await r.json();
      return res.status(200).json(j);
    }

    if (action === 'print' && req.method === 'POST') {
      const r = await withTimeout(fetch(`${PRINT_URL}/api/print`, {
        method:'POST',
        headers: {'Content-Type':'application/json', 'X-PRINT-TOKEN': TOKEN},
        body: JSON.stringify(req.body || {}),
      }), TIMEOUT);
      const j = await r.json();
      return res.status(200).json(j);
    }

    if (action === 'print-topic' && req.method === 'POST') {
      const r = await withTimeout(fetch(`${PRINT_URL}/api/print-topic`, {
        method:'POST',
        headers: {'Content-Type':'application/json', 'X-PRINT-TOKEN': TOKEN},
        body: JSON.stringify(req.body || {}),
      }), TIMEOUT);
      const j = await r.json();
      return res.status(r.status).json(j);
    }

    return res.status(404).json({ ok:false, error:'unknown action' });
  } catch (e:any) {
    return res.status(502).json({ ok:false, error: e?.message || 'proxy error' });
  }
}

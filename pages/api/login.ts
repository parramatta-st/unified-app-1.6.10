import type { NextApiRequest, NextApiResponse } from 'next';
import { serialize } from 'cookie';

export default function handler(req:NextApiRequest, res:NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();
  const { password } = req.body || {};
  if (!password || password !== process.env.TUTOR_PASSWORD) {
    return res.status(401).json({ ok:false, error:'Invalid password' });
  }
  const cookie = serialize('st_auth', 'ok', {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.VERCEL ? true : false,
    maxAge: 60 * 60 * 8, // 8 hours
  });
  res.setHeader('Set-Cookie', cookie);
  res.status(200).json({ ok:true });
}

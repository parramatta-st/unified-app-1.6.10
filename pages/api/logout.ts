import type { NextApiRequest, NextApiResponse } from 'next';
import { serialize } from 'cookie';

export default function handler(req:NextApiRequest, res:NextApiResponse) {
  const cookie = serialize('st_auth', '', {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.VERCEL ? true : false,
    maxAge: 0,
  });
  res.setHeader('Set-Cookie', cookie);
  res.redirect('/login');
}

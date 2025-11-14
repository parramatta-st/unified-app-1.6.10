import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req:NextApiRequest, res:NextApiResponse){
  res.status(200).json({
    NEXT_PUBLIC_CAMPUS_NAME: process.env.NEXT_PUBLIC_CAMPUS_NAME,
    NEXT_PUBLIC_CONTACTS_CSV_URL: process.env.NEXT_PUBLIC_CONTACTS_CSV_URL ? 'set' : 'missing',
    NEXT_PUBLIC_CURRICULUM_CSV_URL: process.env.NEXT_PUBLIC_CURRICULUM_CSV_URL ? 'set' : 'missing',
  });
}

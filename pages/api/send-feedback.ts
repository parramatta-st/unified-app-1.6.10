import type { NextApiRequest, NextApiResponse } from 'next';
import nodemailer from 'nodemailer';

export default async function handler(req:NextApiRequest, res:NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();
  const { toName, subject, text } = req.body || {};
  if (!toName || !subject || !text) return res.status(400).json({ ok:false, error:'Missing fields' });

  const user = process.env.MAIL_USER || '';
  const pass = process.env.MAIL_PASS || '';
  const replyTo = process.env.REPLY_TO || user;
  const campus = process.env.NEXT_PUBLIC_CAMPUS_NAME || 'Success Tutoring Parramatta';

  if (!user || !pass) return res.status(500).json({ ok:false, error:'MAIL_USER/MAIL_PASS missing' });

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user, pass },
    });

    const fromDisplay = `${campus} <${user}>`;
    const info = await transporter.sendMail({
      from: fromDisplay,
      to: toName, // NOTE: this should be the parent's email in production; here we accept a full "Name <email>" or raw email
      subject,
      text, // plain text to avoid HTML quoting issues
      replyTo,
    });

    res.status(200).json({ ok:true, id: info.messageId });
  } catch (e:any) {
    res.status(500).json({ ok:false, error: e?.message || 'Send failed' });
  }
}

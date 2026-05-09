import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(cors());
app.use(express.json());

app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'name, email, and message are required' });
  }

  const mailSubject = subject?.trim() ? subject : `Portfolio Contact from ${name}`;
  const mailText = `Name: ${name}\nEmail: ${email}\nSubject: ${mailSubject}\n\nMessage:\n${message}`;
  const toAddress = process.env.EMAIL_TO || process.env.SMTP_USER;

  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS || !toAddress) {
    console.log('Contact request received but SMTP is not configured. Contact request details:', {
      name,
      email,
      subject: mailSubject,
      message,
    });

    return res.status(500).json({
      error: 'SMTP is not configured. The contact message was not sent.',
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: toAddress,
      subject: mailSubject,
      text: mailText,
      replyTo: email,
    });

    return res.json({ ok: true });
  } catch (error) {
    console.error('Failed to send contact email:', error);
    return res.status(500).json({ error: 'Unable to send email. Check server logs.' });
  }
});

app.listen(port, () => {
  console.log(`Local API server listening on http://localhost:${port}`);
});

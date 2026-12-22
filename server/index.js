import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const MESSAGES_FILE = path.join(__dirname, 'messages.json');

const app = express();
const PORT = process.env.PORT || 5000;

const GMAIL_USER = (process.env.GMAIL_USER || 'shalemmarapakula96@gmail.com').trim();
const GMAIL_APP_PASSWORD = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
const CONTACT_TO = (process.env.CONTACT_TO || 'shalemmarapakula96@gmail.com').trim();

const mailConfigured = Boolean(GMAIL_USER && GMAIL_APP_PASSWORD);

const transporter = mailConfigured
  ? nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: GMAIL_USER,
        pass: GMAIL_APP_PASSWORD,
      },
    })
  : null;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildMailtoUrl({ name, email, subject, message }) {
  const mailSubject = encodeURIComponent(`[Portfolio] ${subject}`);
  const mailBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  return `mailto:${CONTACT_TO}?subject=${mailSubject}&body=${mailBody}`;
}

app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'SHALEM.DEV Full Stack Portfolio API',
    emailConfigured: mailConfigured,
    recipient: CONTACT_TO,
    timestamp: new Date().toISOString(),
  });
});

// Save contact message and email it to shalemmarapakula96@gmail.com
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body || {};

  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim();
  const cleanSubject = String(subject || '').trim();
  const cleanMessage = String(message || '').trim();

  if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
    return res.status(400).json({
      ok: false,
      error: 'Please fill out all fields before sending.',
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(cleanEmail)) {
    return res.status(400).json({
      ok: false,
      error: 'Please enter a valid email address.',
    });
  }

  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: cleanName,
    email: cleanEmail,
    subject: cleanSubject,
    message: cleanMessage,
    createdAt: new Date().toISOString(),
    emailed: false,
  };

  const mailtoUrl = buildMailtoUrl(entry);

  // Send email via Gmail SMTP when configured
  if (transporter) {
    try {
      await transporter.sendMail({
        from: `"SHALEM.DEV Portfolio" <${GMAIL_USER}>`,
        to: CONTACT_TO,
        replyTo: `"${cleanName.replace(/["\r\n]/g, '')}" <${cleanEmail}>`,
        subject: `[Portfolio Contact] ${cleanSubject}`,
        text: [
          `New message from your portfolio website (SHALEM.DEV):`,
          ``,
          `Name: ${cleanName}`,
          `Email: ${cleanEmail}`,
          `Subject: ${cleanSubject}`,
          ``,
          `Message:`,
          cleanMessage,
        ].join('\n'),
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0f0d26; color: #f8fafc; padding: 24px; border-radius: 12px; border: 1px solid #4c1d95;">
            <h2 style="margin: 0 0 16px; color: #a78bfa;">New Portfolio Message</h2>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 14px;">
              <tr>
                <td style="padding: 6px 0; color: #94a3b8; width: 90px;"><strong>Name:</strong></td>
                <td style="padding: 6px 0; color: #f8fafc;">${escapeHtml(cleanName)}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #94a3b8;"><strong>Email:</strong></td>
                <td style="padding: 6px 0;"><a href="mailto:${escapeHtml(cleanEmail)}" style="color: #38bdf8;">${escapeHtml(cleanEmail)}</a></td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #94a3b8;"><strong>Subject:</strong></td>
                <td style="padding: 6px 0; color: #f8fafc;">${escapeHtml(cleanSubject)}</td>
              </tr>
            </table>
            <div style="background: #171436; padding: 16px; border-radius: 8px; border-left: 3px solid #8b5cf6; white-space: pre-wrap; line-height: 1.6; color: #e2e8f0; font-size: 14px;">${escapeHtml(cleanMessage)}</div>
            <p style="margin: 18px 0 0; font-size: 12px; color: #94a3b8;">Sent from your SHALEM.DEV portfolio contact form. Hit Reply to respond directly to ${escapeHtml(cleanName)}.</p>
          </div>
        `,
      });
      entry.emailed = true;
      console.log(`[contact] Email delivered to ${CONTACT_TO} from ${cleanName} <${cleanEmail}>`);
    } catch (mailErr) {
      console.error('[contact] Gmail SMTP send failed:', mailErr.message);
      // Save backup copy below, then report clearly
      try {
        let existing = [];
        try {
          const raw = await fs.readFile(MESSAGES_FILE, 'utf-8');
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) existing = parsed;
        } catch {
          // fresh file
        }
        existing.unshift(entry);
        await fs.writeFile(MESSAGES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
      } catch {
        // ignore backup error
      }
      return res.status(502).json({
        ok: false,
        error: 'Email delivery failed — check GMAIL_APP_PASSWORD in .env, or use the email link below.',
        mailtoUrl,
      });
    }
  }

  // Always save a backup copy in server/messages.json
  try {
    let existing = [];
    try {
      const raw = await fs.readFile(MESSAGES_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      // File doesn't exist yet — start fresh
    }
    existing.unshift(entry);
    await fs.writeFile(MESSAGES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
  } catch (fsErr) {
    console.error('[contact] Backup save failed:', fsErr.message);
    if (!entry.emailed) {
      return res.status(500).json({
        ok: false,
        error: 'Unable to save or send your message right now. Please email directly.',
        mailtoUrl,
      });
    }
  }

  if (!entry.emailed) {
    console.log(`[contact] Saved message locally (set GMAIL_APP_PASSWORD in .env to email ${CONTACT_TO})`);
    return res.status(201).json({
      ok: true,
      emailed: false,
      message: `Message saved! Add GMAIL_APP_PASSWORD in .env to auto-email ${CONTACT_TO}, or click below to send now.`,
      id: entry.id,
      mailtoUrl,
    });
  }

  return res.status(201).json({
    ok: true,
    emailed: true,
    message: `Message sent successfully to ${CONTACT_TO}!`,
    id: entry.id,
  });
});

// Serve built React frontend in production (after `npm run build`)
app.use(express.static(DIST_DIR));

app.use((req, res, next) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ ok: false, error: 'API route not found.' });
  }
  const indexPath = path.join(DIST_DIR, 'index.html');
  res.sendFile(indexPath, (err) => {
    if (err) {
      next();
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  if (mailConfigured) {
    console.log(`[mail] Gmail SMTP enabled -> delivering contact messages to ${CONTACT_TO}`);
  } else {
    console.log(`[mail] Gmail SMTP not configured yet. Add GMAIL_APP_PASSWORD to .env to email ${CONTACT_TO}`);
  }
});

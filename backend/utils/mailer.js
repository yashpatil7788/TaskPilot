const nodemailer = require('nodemailer');

function frontendUrl() {
  return (process.env.FRONTEND_URL || 'http://localhost:5173').replace(/\/$/, '');
}

async function sendEmail({ to, subject, html, text }) {
  if (process.env.BREVO_API_KEY && process.env.EMAIL_FROM) {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'TaskPilot', email: process.env.EMAIL_FROM },
        to: [{ email: to }],
        subject,
        htmlContent: html,
        textContent: text
      }),
      signal: AbortSignal.timeout(15000)
    });
    if (!response.ok) throw new Error('Email provider rejected the request');
    return response.json();
  }

  // SMTP is available for local development; Render free requires the HTTPS API.
  if (process.env.NODE_ENV !== 'production' && process.env.EMAIL_USER && process.env.EMAIL_PASSWORD) {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASSWORD },
      connectionTimeout: 10000,
      socketTimeout: 15000
    });
    return transporter.sendMail({ from: process.env.EMAIL_USER, to, subject, html, text });
  }
  throw new Error('Email provider is not configured');
}

async function sendInviteEmail(email, token) {
  const link = `${frontendUrl()}/register?token=${encodeURIComponent(token)}`;
  return sendEmail({
    to: email,
    subject: 'Invitation to join TaskPilot',
    html: `<h2>Welcome to TaskPilot!</h2><p>Use this one-time invitation to create your account:</p><p><a href="${link}">Create your account</a></p><p>Invite code: ${token}</p>`,
    text: `Create your TaskPilot account: ${link}\nInvite code: ${token}`
  });
}

module.exports = { sendEmail, sendInviteEmail, frontendUrl };

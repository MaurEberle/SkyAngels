const { onRequest } = require('firebase-functions/v2/https')
const nodemailer = require('nodemailer')

const smtpHost = process.env.SMTP_HOST || 'YOUR_SMTP_HOST'
const smtpPort = Number(process.env.SMTP_PORT || 587)
const smtpUser = process.env.SMTP_USER || 'YOUR_SMTP_USER'
const smtpPass = process.env.SMTP_PASS || 'YOUR_SMTP_PASS'
const mailFrom = process.env.MAIL_FROM || 'YOUR_MAIL_FROM'
const fallbackTo = process.env.CONTACT_EMAIL || 'YOUR_CONTACT_EMAIL'

function isPlaceholder(value) {
  return !value || String(value).startsWith('YOUR_')
}

exports.sendContactEmail = onRequest({ cors: true, region: 'europe-west1' }, async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' })
    return
  }

  const payload = req.body || {}
  const to = payload.to || fallbackTo

  if (isPlaceholder(smtpHost) || isPlaceholder(smtpUser) || isPlaceholder(to)) {
    console.info('[sendContactEmail] SMTP/Keys are placeholders. Payload:', payload)
    res.status(200).json({ ok: true, placeholder: true })
    return
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  })

  await transporter.sendMail({
    from: mailFrom,
    to,
    replyTo: payload.email,
    subject: `Neue Anfrage: ${payload.service || 'Kontakt'}`,
    text: [
      `E-Mail: ${payload.email}`,
      `Telefon: ${payload.phone}`,
      `Ort: ${payload.location}`,
      `Zeitraum: ${payload.dateFrom} – ${payload.dateTo}`,
      `Leistung: ${payload.service}`,
      payload.message ? `Nachricht: ${payload.message}` : null,
    ]
      .filter(Boolean)
      .join('\n'),
  })

  res.status(200).json({ ok: true })
})

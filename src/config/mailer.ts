import nodemailer, { type Transporter } from 'nodemailer';
import { requireEnv } from '../utils/tshelpers.js';

let cachedMailer: Transporter | null = null;

/** Lazily create the SMTP transporter so missing env vars do not crash server startup. */
export function getMailer(): Transporter {
  if (!cachedMailer) {
    cachedMailer = nodemailer.createTransport({
      host: requireEnv('EMAIL_HOST'),
      port: Number(requireEnv('EMAIL_PORT')),
      secure: requireEnv('EMAIL_SECURE') === 'true', // true for 465, false for 587
      auth: {
        user: requireEnv('EMAIL_USER'),
        pass: requireEnv('EMAIL_PASS'),
      },
    });
  }
  return cachedMailer;
}

/** Default From address (e.g. `"Straight Line" <no-reply@straightline-int.com>`). */
export function getMailFrom(): string {
  return requireEnv('MAIL_FROM');
}

/** Internal recipient for all website inquiries. */
export function getMailTo(): string {
  return requireEnv('MAIL_TO');
}

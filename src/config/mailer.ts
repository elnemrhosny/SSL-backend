import nodemailer, { type Transporter } from 'nodemailer';
import { requireEnv } from '../utils/tshelpers';

export const mailer: Transporter = nodemailer.createTransport({
  host: requireEnv('EMAIL_HOST'),
  port: Number(requireEnv('EMAIL_PORT')),
  secure: requireEnv('EMAIL_SECURE') === 'true', // true for 465, false for 587
  auth: {
    user: requireEnv('EMAIL_USER'),
    pass: requireEnv('EMAIL_PASS'),
  },
});

/** Default From address (e.g. `"Straight Line" <no-reply@straightline-int.com>`). */
export const MAIL_FROM = requireEnv('MAIL_FROM');

/** Internal recipient for all website inquiries. */
export const MAIL_TO = requireEnv('MAIL_TO');

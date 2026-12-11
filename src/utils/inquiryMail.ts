import type { SendMailOptions } from 'nodemailer';
import { getMailer, getMailFrom, getMailTo } from '../config/mailer.js';
import type {
  Attachment,
  ImportInquiryData,
  ExportInquiryData,
  SourcingInquiryData,
  LiveInspectionInquiryData,
  BusinessTripInquiryData,
  ContactInfo,
  ContactUs
} from '../utils/typeHelpers.js';

/* =========================================================
 * Brand tokens — Straight Line Logistics & Trade
 * ======================================================= */

const BRAND_RED = '#e30613';    // SLL red — accents, section underlines, logo mark
const BRAND_DARK = '#1a1a1a';   // near-black — headings, primary text
const TEXT_MUTED = '#6b7280';   // labels
const TEXT_STRONG = '#1a1a1a';  // field values
const BORDER = '#e5e7eb';       // dividers
const BG_SOFT = '#f5f5f5';      // page / footer background

/* =========================================================
 * HTML helpers
 * ======================================================= */

function escapeHtml(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Returns false only for null/undefined/empty string. Keeps `false` and `0`. */
function isPresent(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string' && value.trim() === '') return false;
  if (Array.isArray(value) && value.length === 0) return false;
  return true;
}

function isYes(value: unknown): boolean {
  return (
    value === true ||
    value === 1 ||
    value === '1' ||
    value === 'true' ||
    value === 'yes' ||
    value === 'Yes'
  );
}

function renderRow(label: string, value: unknown): string {
  if (!isPresent(value)) return '';
  return `
    <tr>
      <td style="padding:8px 16px 8px 0;color:${TEXT_MUTED};font-size:13px;vertical-align:top;width:42%;">
        ${escapeHtml(label)}
      </td>
      <td style="padding:8px 0;color:${TEXT_STRONG};font-size:14px;vertical-align:top;">
        ${escapeHtml(value)}
      </td>
    </tr>`;
}

function renderHighlightRow(label: string, value: unknown): string {
  if (!isPresent(value)) return '';
  return `
    <tr>
      <td style="padding:8px 16px 8px 0;color:${TEXT_MUTED};font-size:13px;vertical-align:top;width:42%;">
        ${escapeHtml(label)}
      </td>
      <td style="padding:8px 0;color:${BRAND_RED};font-size:18px;font-weight:800;vertical-align:top;">
        ${escapeHtml(value)}
      </td>
    </tr>`;
}

function renderBooleanRow(label: string, value: unknown): string {
  if (value === null || value === undefined || value === '') return '';
  return renderRow(label, isYes(value) ? 'Yes' : 'No');
}

function rows(...items: string[]): string {
  return items.filter(Boolean).join('');
}

function renderSection(title: string, rowsHtml: string): string {
  if (!rowsHtml.trim()) return '';
  return `
    <tr>
      <td style="padding:28px 0 0 0;">
        <div style="font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:${BRAND_DARK};border-bottom:3px solid ${BRAND_RED};padding-bottom:6px;margin-bottom:10px;display:inline-block;">
          ${escapeHtml(title)}
        </div>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;">
          ${rowsHtml}
        </table>
      </td>
    </tr>`;
}

function renderAttachments(attachments: Attachment[] | undefined): string {
  if (!attachments || attachments.length === 0) return '';
  const rowsHtml = attachments
    .filter((a) => a && a.url)
    .map(
      (a, i) => `
        <tr>
          <td style="padding:0 16px 8px 0;color:${TEXT_MUTED};font-size:13px;vertical-align:top;width:42%;">
            ${escapeHtml(a.name ?? `File ${i + 1}`)}
          </td>
          <td style="padding:0 0 8px 0;vertical-align:top;">
            <a href="${escapeHtml(a.url)}" style="color:${BRAND_RED};text-decoration:underline;font-size:14px;">${escapeHtml(a.url)}</a>
          </td>
        </tr>`,
    )
    .join('');
  return renderSection('Attachments', rowsHtml);
}

/* =========================================================
 * Template
 * ======================================================= */

interface TemplateOptions {
  title: string;
  intro: string;
  sections: string[];
  attachments?: Attachment[] | undefined;
}

function createInquiryTemplate(opts: TemplateOptions): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${escapeHtml(opts.title)}</title>
</head>
<body style="margin:0;padding:0;background-color:${BG_SOFT};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:${TEXT_STRONG};">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:${BG_SOFT};">
    <tr>
      <td align="center" style="padding:24px 12px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="640" style="max-width:640px;width:100%;background-color:#ffffff;border-collapse:collapse;border:1px solid ${BORDER};">

          <!-- Red top accent bar -->
          <tr>
            <td style="background-color:${BRAND_RED};height:4px;line-height:4px;font-size:4px;">&nbsp;</td>
          </tr>

          <!-- Brand header -->
          <tr>
            <td style="background-color:#ffffff;padding:20px 32px;border-bottom:1px solid ${BORDER};">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="vertical-align:middle;padding-right:10px;">
                    <span style="display:inline-block;background-color:${BRAND_RED};color:#ffffff;font-size:18px;font-weight:800;letter-spacing:1px;padding:4px 8px;border-radius:3px;">SLL</span>
                  </td>
                  <td style="vertical-align:middle;">
                    <div style="color:${BRAND_DARK};font-size:13px;font-weight:700;letter-spacing:1.5px;line-height:1.2;">STRAIGHT LINE</div>
                    <div style="color:${BRAND_RED};font-size:10px;font-weight:600;letter-spacing:2px;line-height:1.2;margin-top:2px;">LOGISTICS &amp; TRADE</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Title -->
          <tr>
            <td style="padding:28px 32px 0 32px;">
              <div style="font-size:20px;font-weight:700;color:${BRAND_DARK};line-height:1.3;">${escapeHtml(opts.title)}</div>
              <div style="font-size:14px;color:${TEXT_MUTED};margin-top:8px;line-height:1.5;">${escapeHtml(opts.intro)}</div>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:0 32px 28px 32px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;">
                ${opts.sections.filter(Boolean).join('')}
                ${renderAttachments(opts.attachments)}
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:${BG_SOFT};border-top:3px solid ${BRAND_RED};padding:16px 32px;">
              <div style="font-size:11px;color:${TEXT_MUTED};line-height:1.6;letter-spacing:0.3px;">
                Received through the Straight Line Logistics &amp; Trade website inquiry form.
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/* =========================================================
 * Shared send helper
 * ======================================================= */

interface SendInquiryOptions {
  subject: string;
  title: string;
  intro: string;
  replyTo?: string | undefined;
  sections: string[];
  attachments?: Attachment[] | undefined;
}

async function sendInquiryMail(opts: SendInquiryOptions) {
  const html = createInquiryTemplate(opts);
  const mailTo = getMailTo();

  const mailOptions: SendMailOptions = {
    from: getMailFrom(),
    to: mailTo,
    subject: opts.subject,
    html,
  };
  if (opts.replyTo) mailOptions.replyTo = opts.replyTo;

  try {
    return await getMailer().sendMail(mailOptions);
  } catch (err) {
    // Log without leaking SMTP credentials
    console.error('[mail] failed to send inquiry', {
      subject: opts.subject,
      to: mailTo,
      error: err instanceof Error ? err.message : err,
    });
    throw err;
  }
}

/* =========================================================
 * Shared field builders
 * ======================================================= */

function contactRows(data: ContactInfo): string {
  return rows(
    renderRow('Full Name', data.fullName),
    renderRow('Company', data.company),
    renderRow('Email', data.email),
    renderRow('Phone / WhatsApp', data.phone),
    renderRow('Preferred Contact Method', data.preferredContactMethod),
  );
}

/* =========================================================
 * 1. Import Inquiry
 * ======================================================= */

export async function sendImportInquiry(data: ImportInquiryData) {
  const isFCL = data.shipmentType === 'FCL';

  const cargoFields: Array<[string, unknown]> = [
    ['Product Name', data.productName],
    [
      'Total Weight',
      data.totalWeight != null
        ? `${data.totalWeight}${data.weightUnit ? ` ${data.weightUnit}` : ''}`
        : undefined,
    ],
    ['Origin Country', data.originCountry],
    ['Port of Loading (POL)', data.pol],
    ['Destination Country', data.destinationCountry],
    ['Port of Discharge (POD)', data.pod],
  ];

  if (isFCL) {
    cargoFields.push(
      ['Container Type', data.containerType],
      ['Number of Containers', data.containerCount],
    );
  } else {
    cargoFields.push(
      ['Total CBM', data.totalCBM],
      ['Package Dimensions', data.packageDimensions],
      ['Package Quantity', data.packageQuantity],
    );
  }

  const sections = [
    renderSection('Customer Information', contactRows(data)),
    renderSection('Shipment Type', renderRow('Shipment Type', data.shipmentType)),
    renderSection(
      'Cargo Details',
      rows(...cargoFields.map(([l, v]) => renderRow(l, v))),
    ),
    renderSection(
      'Commercial Details',
      rows(
        renderBooleanRow('Import Licence', data.importLicence),
        renderBooleanRow('Customs Clearance', data.customsClearance),
        renderRow(
          'Total Invoice Value',
          data.totalInvoiceValue != null
            ? `${data.totalInvoiceValue}${data.currency ? ` ${data.currency}` : ''}`
            : undefined,
        ),
      ),
    ),
  ];

  return sendInquiryMail({
    subject: `New Import Inquiry — ${data.shipmentType}`,
    title: 'New Import Request',
    intro: `A new ${data.shipmentType} import inquiry has been submitted through the website.`,
    replyTo: data.email,
    sections,
    attachments: data.attachments,
  });
}

/* =========================================================
 * 2. Export Inquiry
 * ======================================================= */

export async function sendExportInquiry(data: ExportInquiryData) {
  const isFCL = data.shipmentType === 'FCL';

  const cargoFields: Array<[string, unknown]> = [
    ['Product Name', data.productName],
    [
      'Total Weight',
      data.totalWeight != null
        ? `${data.totalWeight}${data.weightUnit ? ` ${data.weightUnit}` : ''}`
        : undefined,
    ],
    ['Origin Country', data.originCountry],
    ['Port of Loading (POL)', data.pol],
    ['Destination Country', data.destinationCountry],
    ['Port of Discharge (POD)', data.pod],
  ];

  if (isFCL) {
    cargoFields.push(
      ['Container Type', data.containerType],
      ['Number of Containers', data.containerCount],
    );
  } else {
    cargoFields.push(
      ['Total CBM', data.totalCBM],
      ['Package Dimensions', data.packageDimensions],
      ['Package Quantity', data.packageQuantity],
    );
  }

  const sections = [
    renderSection('Customer Information', contactRows(data)),
    renderSection('Shipment Type', renderRow('Shipment Type', data.shipmentType)),
    renderSection(
      'Cargo Details',
      rows(...cargoFields.map(([l, v]) => renderRow(l, v))),
    ),
    renderSection(
      'Commercial Details',
      rows(
        renderBooleanRow('Export Licence', data.exportLicence),
        renderBooleanRow('Customs Clearance', data.customsClearance),
        renderRow(
          'Total Invoice Value',
          data.totalInvoiceValue != null
            ? `${data.totalInvoiceValue}${data.currency ? ` ${data.currency}` : ''}`
            : undefined,
        ),
      ),
    ),
  ];

  return sendInquiryMail({
    subject: `New Export Inquiry — ${data.shipmentType}`,
    title: 'New Export Request',
    intro: `A new ${data.shipmentType} export inquiry has been submitted through the website.`,
    replyTo: data.email,
    sections,
    attachments: data.attachments,
  });
}

/* =========================================================
 * 3. Sourcing Inquiry
 * ======================================================= */

export async function sendSourcingInquiry(data: SourcingInquiryData) {
  const targetPriceValue =
    data.targetPrice != null
      ? `${data.currency ?? ''}${data.targetPrice}${
          data.targetPriceUnit ? ` / ${data.targetPriceUnit}` : ''
        }`.trim()
      : undefined;

  const sections = [
    renderSection('Customer Information', contactRows(data)),
    renderSection(
      'Sourcing Request',
      rows(
        renderRow('Product Name', data.productName),
        renderHighlightRow('Target Price', targetPriceValue),
        renderRow('Estimated Total Value', data.estimatedTotalValue) ,
        renderRow('Quantity', data.quantity),
        renderRow('Preferred Sourcing Country', data.preferredSourcingCountry),
        renderRow('Required Delivery Date', data.requiredDeliveryDate),
      ),
    ),
    data.productInformation
      ? `
        <tr>
          <td style="padding:28px 0 0 0;">
            <div style="font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:${BRAND_DARK};border-bottom:3px solid ${BRAND_RED};padding-bottom:6px;margin-bottom:10px;display:inline-block;">
              Product Information
            </div>
            <div style="font-size:14px;color:${TEXT_STRONG};line-height:1.6;white-space:pre-wrap;">
              ${escapeHtml(data.productInformation)}
            </div>
          </td>
        </tr>`
      : '',
  ];

  return sendInquiryMail({
    subject: `New Sourcing Inquiry — ${data.productName}`,
    title: 'New Sourcing Request',
    intro: 'A new product sourcing inquiry has been submitted through the website.',
    replyTo: data.email,
    sections,
    attachments: data.attachments,
  });
}

/* =========================================================
 * 4. Live Inspection Inquiry
 * ======================================================= */

export async function sendLiveInspectionInquiry(data: LiveInspectionInquiryData) {
  const isLab = data.inspectionType === 'Laboratory';
  const isMech = data.inspectionType === 'Mechanical';

  const labFields = isLab
    ? rows(
        renderRow('Requested Test Standard', data.testStandard),
        renderRow('Sample Quantity', data.sampleQuantity),
        data.laboratoryDocumentUrl
          ? `
            <tr>
              <td style="padding:8px 16px 8px 0;color:${TEXT_MUTED};font-size:13px;vertical-align:top;width:42%;">
                Laboratory Document
              </td>
              <td style="padding:8px 0;vertical-align:top;">
                <a href="${escapeHtml(data.laboratoryDocumentUrl)}" style="color:${BRAND_RED};text-decoration:underline;font-size:14px;">${escapeHtml(data.laboratoryDocumentUrl)}</a>
              </td>
            </tr>`
          : '',
      )
    : '';

  const mechFields = isMech
    ? renderRow('Performance / Equipment Criteria', data.performanceCriteria)
    : '';

  const sections = [
    renderSection('Customer Information', contactRows(data)),
    renderSection(
      'Inspection Details',
      rows(
        renderRow('Inspection Country', data.inspectionCountry),
        renderRow('Product Name', data.productName),
        renderRow('Supplier Address', data.supplierAddress),
        renderRow('Inspection Type', data.inspectionType),
      ),
    ),
    isLab ? renderSection('Laboratory Inspection', labFields) : '',
    isMech ? renderSection('Mechanical Inspection', mechFields) : '',
    renderSection(
      'Scheduling & Authorization',
      rows(
        renderRow('Preferred Inspection Date', data.preferredInspectionDate),
        renderRow('Supplier Contact Person', data.supplierContactPerson),
        renderBooleanRow('Permission to Contact Supplier', data.permissionToContactSupplier),
      ),
    ),
  ];

  return sendInquiryMail({
    subject: `New Live Inspection Inquiry — ${data.productName}`,
    title: 'New Live Inspection Request',
    intro: 'A new live inspection inquiry has been submitted through the website.',
    replyTo: data.email,
    sections,
    attachments: data.attachments,
  });
}

/* =========================================================
 * 5. Business Trip Inquiry
 * ======================================================= */

export async function sendBusinessTripInquiry(data: BusinessTripInquiryData) {
  const tripDates =
    data.travelDates ??
    (data.travelStartDate && data.travelEndDate
      ? `${data.travelStartDate} → ${data.travelEndDate}`
      : undefined);

  const airportFields = isYes(data.airportPickup)
    ? renderSection(
        'Airport Pickup Details',
        rows(
          renderRow('Arrival Airport', data.arrivalAirport),
          renderRow('Flight Number', data.flightNumber),
          renderRow('Arrival Date', data.arrivalDate),
          renderRow('Arrival Time', data.arrivalTime),
        ),
      )
    : '';

  const carFields = isYes(data.carWithDriver)
    ? renderSection(
        'Car with Driver Details',
        rows(
          renderRow('Number of Days', data.carDays),
          renderRow('Passenger Count', data.passengerCount),
          renderRow('Preferred Vehicle Type', data.preferredVehicleType),
        ),
      )
    : '';

  const hotelFields = isYes(data.hotelReservation)
    ? renderSection(
        'Hotel Reservation Details',
        rows(
          renderRow('Check-in Date', data.checkInDate),
          renderRow('Check-out Date', data.checkOutDate),
          renderRow('Number of Guests', data.numberOfGuests),
          renderRow('Room Preference', data.roomPreference),
        ),
      )
    : '';

  const translatorFields = isYes(data.translator)
    ? renderSection(
        'Translator Details',
        rows(
          renderRow('Language', data.translatorLanguage),
          renderRow('Number of Days', data.translatorDays),
          renderRow('Business Purpose', data.businessPurpose),
        ),
      )
    : '';

  const sections = [
    renderSection('Customer Information', contactRows(data)),
    renderSection(
      'Trip Details',
      rows(
        renderRow('Destination Country', data.destinationCountry),
        renderRow('Travel Dates', tripDates),
      ),
    ),
    renderSection(
      'Requested Services',
      rows(
        renderBooleanRow('Airport Pickup', data.airportPickup),
        renderBooleanRow('Car with Driver', data.carWithDriver),
        renderBooleanRow('Hotel Reservation', data.hotelReservation),
        renderBooleanRow('Translator', data.translator),
      ),
    ),
    airportFields,
    carFields,
    hotelFields,
    translatorFields,
  ];

  return sendInquiryMail({
    subject: `New Business Trip Inquiry — ${data.destinationCountry}`,
    title: 'New Business Trip Request',
    intro: 'A new business trip inquiry has been submitted through the website.',
    replyTo: data.email,
    sections,
    // attachments: data.attachments, // uncomment only if BusinessTripInquiryData gains an `attachments` field
  });
}

/* =========================================================
 * 6. Contact Us Inquiry
 * ======================================================= */

export async function sendContactInquiry(data: ContactUs) {
  const sections = [
    renderSection('Customer Information', contactRows(data)),
    renderSection(
      'Additional Details',
      rows(
        renderRow('Country', data.country),
        renderRow('How They Heard About Us', data.howDidYouHearAboutUs),
      ),
    ),
    data.message
      ? `
        <tr>
          <td style="padding:28px 0 0 0;">
            <div style="font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:${BRAND_DARK};border-bottom:3px solid ${BRAND_RED};padding-bottom:6px;margin-bottom:10px;display:inline-block;">
              Message
            </div>
            <div style="font-size:14px;color:${TEXT_STRONG};line-height:1.6;white-space:pre-wrap;">
              ${escapeHtml(data.message)}
            </div>
          </td>
        </tr>`
      : '',
  ];

  return sendInquiryMail({
    subject: `New Contact Us Message — ${data.fullName}`,
    title: 'New Contact Us Message',
    intro: 'A new message has been submitted through the Contact Us form.',
    replyTo: data.email,
    sections,
  });
}

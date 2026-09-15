import type { Request } from "express";

export interface Attachment {
  url: string;
  name?: string | undefined;
}

export interface ContactInfo {
  fullName: string;
  company?: string | undefined;
  email: string;
  phone: string;
  preferredContactMethod?: string | undefined;
}

export interface ContactUs extends ContactInfo{
  howDidYouHearAboutUs: string;
  message: string;
  country: string;
}

export type ShipmentType = 'FCL' | 'LCL';

export interface BaseShipmentData extends ContactInfo {
  shipmentType: ShipmentType;
  productName: string;
  totalWeight?: number | string | undefined;
  weightUnit?: string | undefined;
  originCountry: string;
  pol: string; // Port of Loading
  destinationCountry: string;
  pod: string; // Port of Discharge
  customsClearance?: boolean | string | undefined;
  totalInvoiceValue?: number | string | undefined;
  currency?: string | undefined;
  attachments?: Attachment[] | undefined;
}

export interface ImportInquiryData extends BaseShipmentData {
  importLicence?: boolean | string | undefined;
  // FCL
  containerType?: string | undefined;
  containerCount?: number | string | undefined;
  // LCL
  totalCBM?: number | string | undefined;
  packageDimensions?: string | undefined;
  packageQuantity?: number | string | undefined;
}

export interface ExportInquiryData extends BaseShipmentData {
  exportLicence?: boolean | string | undefined;
  // FCL
  containerType?: string | undefined;
  containerCount?: number | string | undefined;
  // LCL
  totalCBM?: number | string | undefined;
  packageDimensions?: string | undefined;
  packageQuantity?: number | string | undefined;
}

export interface SourcingInquiryData extends ContactInfo {
  productName: string;
  targetPrice?: number | string | undefined;
  currency?: string | undefined;
  targetPriceUnit?: string | undefined;
  productInformation?: string | undefined;
  estimatedTotalValue?:  string | undefined;
  quantity?: number | string | undefined;
  preferredSourcingCountry: string;
  requiredDeliveryDate?: string | undefined;
  attachments?: Attachment[] | undefined;
}

export type InspectionType = 'Visual' | 'Laboratory' | 'Mechanical' | string;

export interface LiveInspectionInquiryData extends ContactInfo {
  inspectionCountry: string;
  productName: string;
  supplierAddress: string;
  inspectionType: InspectionType;
  // Laboratory only
  testStandard?: string | undefined;
  sampleQuantity?: number | string | undefined;
  laboratoryDocumentUrl?: string | undefined;
  // Mechanical only
  performanceCriteria?: string | undefined;
  // Scheduling
  preferredInspectionDate?: string | undefined;
  supplierContactPerson?: string | undefined;
  permissionToContactSupplier?: boolean | string | undefined;
  attachments?: Attachment[] | undefined;
}

export interface BusinessTripInquiryData extends ContactInfo {
  destinationCountry: string;
  travelDates?: string | undefined;
  travelStartDate?: string | undefined;
  travelEndDate?: string | undefined;

  airportPickup?: boolean | string | undefined;
  carWithDriver?: boolean | string | undefined;
  hotelReservation?: boolean | string | undefined;
  translator?: boolean | string | undefined;

  // Airport Pickup = Yes
  arrivalAirport: string;
  flightNumber?: string | undefined;
  arrivalDate: string;
  arrivalTime?: string | undefined;

  // Car with Driver = Yes
  carDays?: number | string | undefined;
  passengerCount?: number | string | undefined;
  preferredVehicleType?: string | undefined;

  // Hotel Reservation = Yes
  checkInDate: string;
  checkOutDate?: string | undefined;
  numberOfGuests: number | string;
  roomPreference?: string | undefined;

  // Translator = Yes
  translatorLanguage?: string | undefined;
  translatorDays?: number | string | undefined;
  businessPurpose?: string | undefined;
}

export function toAttachments(files: Request['files']): Attachment[] {
  if (!files) return [];
  const list = Array.isArray(files) ? files : Object.values(files).flat();
  return list
    .filter((f): f is Express.Multer.File => Boolean(f?.path))
    .map((f) => ({ url: f.path, name: f.originalname }));
}

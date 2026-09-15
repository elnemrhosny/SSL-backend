import asyncHandler from "../../utils/asyncHandler";
import type { Request, Response } from 'express';
import { toAttachments } from "../../utils/typeHelpers";
import type { ImportInquiryData } from "../../utils/typeHelpers";
import { sendImportInquiry } from "../../utils/inquiryMail";

export const fclInquiry = asyncHandler(async (req: Request, res: Response) => {
  const data: ImportInquiryData = {
    fullName: req.body.fullName,
    company: req.body.company,
    email: req.body.email,
    phone: req.body.phone,
    preferredContactMethod : req.body.preferredContactMethod,
    productName : req.body.productName,
    totalWeight: req.body.totalWeight,
    originCountry : req.body.originCountry ,
    pol : req.body.pol ,
    weightUnit : req.body.weightUnit ,
    destinationCountry : req.body.destinationCountry ,
    pod : req.body.pod ,
    customsClearance : req.body.customsClearance ,
    totalInvoiceValue : req.body.totalInvoiceValue ,
    currency : req.body.currency ,
    importLicence : req.body.importLicence ,
    containerType : req.body.containerType ,
    containerCount: req.body.containerCount,
    attachments: toAttachments(req.files),
    shipmentType : 'FCL'
  };
  await sendImportInquiry(data);
  await sendImportInquiry(data);
  res.status(201).json({code : 201 , message : 'Request successfull'})
});

export const lclInquiry = asyncHandler(async (req: Request, res: Response) => {
  const data: ImportInquiryData = {
    fullName: req.body.fullName,
    company: req.body.company,
    email: req.body.email,
    phone: req.body.phone,
    preferredContactMethod : req.body.preferredContactMethod,
    productName : req.body.productName,
    totalWeight: req.body.totalWeight,
    originCountry : req.body.originCountry ,
    pol : req.body.pol ,
    weightUnit : req.body.weightUnit ,
    destinationCountry : req.body.destinationCountry ,
    pod : req.body.pod ,
    customsClearance : req.body.customsClearance ,
    totalInvoiceValue : req.body.totalInvoiceValue ,
    currency : req.body.currency ,
    importLicence : req.body.importLicence ,
    totalCBM: req.body.totalCBM,
    packageDimensions: req.body.packageDimensions,
    packageQuantity : req.body.packageQuantity,
    attachments: toAttachments(req.files),
    shipmentType : 'LCL'
  };
  await sendImportInquiry(data);
  res.status(201).json({code : 201 , message : 'Request successfull'})
});

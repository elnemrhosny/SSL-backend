import asyncHandler from "../../utils/asyncHandler.js";
import  { type ExportInquiryData , toAttachments } from "../../utils/typeHelpers.js";
import type { Request, Response } from "express";
import { sendExportInquiry } from "../../utils/inquiryMail.js";


export const fclInquiry = asyncHandler(async (req: Request, res: Response) => {
  const data: ExportInquiryData = {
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
    exportLicence : req.body.exportLicence ,
    containerType: req.body.containerType,
    containerCount: req.body.containerCount,
    attachments: toAttachments(req.files),
    shipmentType : 'FCL'
  };
  await sendExportInquiry(data);
  res.status(201).json({code : 201 , message : 'Request successfull'})
});



export const lclInquiry = asyncHandler(async (req: Request, res: Response) => {
  const data: ExportInquiryData = {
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
    exportLicence : req.body.exportLicence ,
    totalCBM: req.body.totalCBM,
    packageDimensions: req.body.packageDimensions,
    packageQuantity : req.body.packageQuantity,
    attachments: toAttachments(req.files),
    shipmentType : 'LCL'
  };
  await sendExportInquiry(data);
  res.status(201).json({code : 201 , message : 'Request successfull'})
});

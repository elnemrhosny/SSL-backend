import asyncHandler from "../../utils/asyncHandler.js";
import  { type LiveInspectionInquiryData , toAttachments } from "../../utils/typeHelpers.js";
import type { Request, Response } from "express";
import { sendLiveInspectionInquiry } from "../../utils/inquiryMail.js";


export const inspectionInquiry = asyncHandler(async (req: Request, res: Response) => {
  const data: LiveInspectionInquiryData = {
    fullName: req.body.fullName,
    company: req.body.company,
    email: req.body.email,
    phone: req.body.phone,
    preferredContactMethod : req.body.preferredContactMethod,
    productName: req.body.productName,
    inspectionCountry : req.body.inspectionCountry,
    supplierAddress : req.body.supplierAddress ,
    inspectionType : req.body.inspectionType ,
    testStandard : req.body.testStandard ,
    sampleQuantity : req.body.sampleQuantity,
    laboratoryDocumentUrl : req.body.laboratoryDocumentUrl ,
    performanceCriteria : req.body.performanceCriteria ,
    preferredInspectionDate: req.body.preferredInspectionDate,
    supplierContactPerson: req.body.supplierContactPerson,
    permissionToContactSupplier : req.body.permissionToContactSupplier,
    attachments: toAttachments(req.files),
  };

  await sendLiveInspectionInquiry(data);
  res.status(201).json({code : 201 , message : 'Request successfull'})
})

import asyncHandler from "../../utils/asyncHandler.js";
import  { type SourcingInquiryData , toAttachments } from "../../utils/typeHelpers.js";
import type { Request, Response } from "express";
import { sendSourcingInquiry } from "../../utils/inquiryMail.js";


export const sourcingInquiry = asyncHandler(async (req: Request, res: Response) => {
  const data: SourcingInquiryData = {
    fullName: req.body.fullName,
    company: req.body.company,
    email: req.body.email,
    phone: req.body.phone,
    preferredContactMethod : req.body.preferredContactMethod,
    productName : req.body.productName,
    targetPrice : req.body.targetPrice ,
    targetPriceUnit : req.body.targetPriceUnit ,
    productInformation : req.body.productInformation ,
    estimatedTotalValue : req.body.estimatedTotalValue,
    currency : req.body.currency ,
    quantity : req.body.quantity ,
    preferredSourcingCountry: req.body.preferredSourcingCountry,
    requiredDeliveryDate: req.body.requiredDeliveryDate,
    attachments: toAttachments(req.files),
  };

  await sendSourcingInquiry(data);
  res.status(201).json({code : 201 , message : 'Request successfull'})
})

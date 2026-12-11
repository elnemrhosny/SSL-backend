import asyncHandler from "../../utils/asyncHandler.js";
import  { type ContactUs } from "../../utils/typeHelpers.js";
import type { Request, Response } from "express";
import { sendContactInquiry } from "../../utils/inquiryMail.js";


export const contactInquiry = asyncHandler(async (req: Request, res: Response) => {
  const data: ContactUs = {
    fullName: req.body.fullName,
    email: req.body.email,
    phone: req.body.phone,
    country : req.body.country,
    howDidYouHearAboutUs : req.body.howDidYouHearAboutUs ,
    message : req.body.message ,
  };

  await sendContactInquiry(data);
  res.status(201).json({code : 201 , message : 'Request successfull'})
})

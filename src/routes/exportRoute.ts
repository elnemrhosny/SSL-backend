import { Router } from "express";
import { body } from "express-validator";
import validate from '../middleware/validate.js';
import { lclInquiry, fclInquiry } from "../controllers/inquiry/export.js";
import { upload } from "../config/cloudinary.js";
const router = Router();





router.post('/fcl',   upload.array('attachments' , 10) , body('fullName').isString().withMessage('Fullname has to be a string'),
  body('phone').isString().withMessage('Phone has to be a string'),
  body('company').optional().isString().withMessage('Company has to be a string'),
  body('email').isEmail().withMessage('Email is Invalid'),
  body('preferredContactMethod').isString().withMessage('Preffered Contact Method has to be a string'),
  body('productName').isString().withMessage('Product name has to be a string'),
  body('totalWeight').isNumeric().withMessage('Total weight has to be a number'),
  body('weightUnit').isString().withMessage('Weight unit has to be a string'),
  body('originCountry').isString().withMessage('Origin country has to be a string'),
  body('pol').isString().withMessage('Pol has to be a string'),
  body('destinationCountry').isString().withMessage('Destination country has to be a string'),
  body('pod').isString().withMessage('Pod has to be a string'),
  body('containerType').isString().withMessage('Container type has to be a string'),
  body('containerCount').isNumeric().withMessage('Container count has to be a number'),
  body('exportLicence').isString().withMessage('Export licence has to be a string'),
  body('customsClearance').isString().withMessage('Customs clearance has to be a string'),
  body('totalInvoiceValue').optional().isNumeric().withMessage('Total invoice value has to be a number'),
  body('currency').isString().withMessage('Currency has to be a string'),
  validate,
  fclInquiry
);





router.post('/lcl', upload.array('attachments' , 10)  , body('fullName').isString().withMessage('Fullname has to be a string'),
  body('phone').isString().withMessage('Phone has to be a string'),
  body('company').optional().isString().withMessage('Company has to be a string'),
  body('email').isEmail().withMessage('Email is Invalid'),
  body('preferredContactMethod').isString().withMessage('Preffered Contact Method has to be a string'),
  body('productName').isString().withMessage('Product name has to be a string'),
  body('totalWeight').isNumeric().withMessage('Total weight has to be a number'),
  body('weightUnit').isString().withMessage('Weight unit has to be a string'),
  body('originCountry').isString().withMessage('Origin country has to be a string'),
  body('pol').isString().withMessage('Pol has to be a string'),
  body('destinationCountry').isString().withMessage('Destination country has to be a string'),
  body('pod').isString().withMessage('Pod has to be a string'),
  body('packageDimensions').optional().isString().withMessage('Package dimensions type has to be a string'),
  body('totalCBM').optional().isNumeric().withMessage('Total CBM count has to be a number'),
  body('exportLicence').isString().withMessage('exportLicence licence has to be a string'),
  body('packageQuantity').optional().isNumeric().withMessage('Package quantity count has to be a number'),
  body('customsClearance').isString().withMessage('Customs clearance has to be a string'),
  body('totalInvoiceValue').optional().isNumeric().withMessage('Total invoice value has to be a number'),
  body('currency').isString().withMessage('Currency has to be a string'),
  validate,
  lclInquiry
);



export default router;

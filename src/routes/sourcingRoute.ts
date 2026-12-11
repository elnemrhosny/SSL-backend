import { Router } from "express";
import { body } from "express-validator";
import validate from '../middleware/validate.js';
import { sourcingInquiry } from "../controllers/inquiry/sourcing.js";
import { upload } from "../config/cloudinary.js";
const router = Router();




router.post('/',  upload.array('attachments' , 10) , body('fullName').isString().withMessage('Fullname has to be a string'),
  body('phone').isString().withMessage('Phone has to be a string'),
  body('company').optional().isString().withMessage('Company has to be a string'),
  body('email').isEmail().withMessage('Email is Invalid'),
  body('preferredContactMethod').isString().withMessage('Preffered Contact Method has to be a string'),
  body('productName').isString().withMessage('Product name has to be a string'),
  body('targetPrice').isNumeric().withMessage('Target price has to be a number'),
  body('targetPriceUnit').isString().withMessage('Target price unit has to be a string'),
  body('productInformation').isString().withMessage('Product information has to be a string'),
  body('estimatedTotalValue').optional().isString().withMessage('Estimated total value count has to be a string'),
  body('currency').isString().withMessage('Currency has to be a string'),
  body('quantity').optional().isNumeric().withMessage('Quantity has to be a number'),
  body('preferredSourcingCountry').isString().withMessage('Preferred sourcing country value has to be a string'),
  body('requiredDeliveryDate').optional().isString().withMessage('Required delivery date has to be a string'),
  validate,
  sourcingInquiry
);

export default router;

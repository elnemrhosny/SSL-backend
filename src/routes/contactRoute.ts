import { Router } from "express";
import { body } from "express-validator";
import validate from '../middleware/validate.js';
import { contactInquiry } from "../controllers/inquiry/contact.js";
const router = Router();




router.post('/', body('fullName').isString().withMessage('Fullname has to be a string'),
  body('phone').isString().withMessage('Phone has to be a string'),
  body('email').isEmail().withMessage('Email is Invalid'),
  body('country').isString().withMessage('Country has to be a string'),
  body('howDidYouHearAboutUs').isString().withMessage('How did u hear about us has to be a string'),
  body('message').isString().withMessage('Message has to be a string'),

  validate,
  contactInquiry
);

export default router;

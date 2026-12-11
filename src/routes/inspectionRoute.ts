import { Router } from "express";
import { body } from "express-validator";
import validate from '../middleware/validate.js';
import { inspectionInquiry } from "../controllers/inquiry/inspection.js";
import { upload } from "../config/cloudinary.js";
const router = Router();





router.post('/', upload.array('attachments' , 10)  , body('fullName').isString().withMessage('Fullname has to be a string'),
  body('phone').isString().withMessage('Phone has to be a string'),
  body('company').optional().isString().withMessage('Company has to be a string'),
  body('email').isEmail().withMessage('Email is Invalid'),
  body('preferredContactMethod').isString().withMessage('Preffered Contact Method has to be a string'),
  body('productName').isString().withMessage('Product name has to be a string'),
  body('inspectionCountry').isString().withMessage('Inspection country has to be a number'),
  body('supplierAddress').isString().withMessage('Supplier address has to be a string'),
  body('inspectionType').isString().withMessage('Inspection type has to be a string'),
  body('testStandard').optional().isString().withMessage('Test standard has to be a string'),
  body('sampleQuantity').optional().isNumeric().withMessage('Sample quantity has to be a number'),
  body('laboratoryDocumentUrl').optional().isString().withMessage('Laboratory document url has to be a string'),
  body('performanceCriteria').optional().isString().withMessage('Performance criteria has to be a string'),
  body('preferredInspectionDate').optional().isString().withMessage('Preferred inspection date has to be a string'),
  body('supplierContactPerson').optional().isString().withMessage('Supplier contactr person has to be a string'),
  body('permissionToContactSupplier').optional().isString().withMessage('Permission to contact supplier has to be a string'),
  validate,
  inspectionInquiry
);



export default router;

import { Router } from 'express';
import { body } from 'express-validator';
import validate from '../middleware/validate.js';
import { businessTripInquiry } from '../controllers/inquiry/businessTrip.js';
import { upload } from '../config/cloudinary.js';
const router = Router();

router.post(
  '/',
  upload.none(),
  /* ----------------------- Shared contact ----------------------- */
  body('fullName').isString().withMessage('Fullname has to be a string'),
  body('phone').isString().withMessage('Phone has to be a string'),
  body('company').optional().isString().withMessage('Company has to be a string'),
  body('email').isEmail().withMessage('Email is Invalid'),
  body('preferredContactMethod')
    .isIn(['email', 'phone', 'whatsapp'])
    .withMessage('Preferred contact method must be email, phone or whatsapp'),

  /* ----------------------- Trip ----------------------- */
  body('destinationCountry')
    .isString()
    .withMessage('Destination country has to be a string'),
  body('travelDates')
    .optional()
    .isString()
    .withMessage('Travel dates has to be a string'),
  body('travelStartDate')
    .optional()
    .isISO8601()
    .withMessage('Travel start date must be a valid date'),
  body('travelEndDate')
    .optional()
    .isISO8601()
    .withMessage('Travel end date must be a valid date'),

  /* ----------------------- Service toggles ----------------------- */
  body('airportPickup').optional().isIn(['true', 'false']).toBoolean(),
  body('carWithDriver').optional().isIn(['true', 'false']).toBoolean(),
  body('hotelReservation').optional().isIn(['true', 'false']).toBoolean(),
  body('translator').optional().isIn(['true', 'false']).toBoolean(),

  /* ----------------------- Airport pickup (conditional) ----------------------- */
  body('arrivalAirport')
    .if(body('airportPickup').equals('true'))
    .isString()
    .withMessage('Arrival airport is required when airport pickup is selected'),
  body('flightNumber').optional()
    .if(body('airportPickup').equals('true'))
    .isString()
    .withMessage('Flight number is required when airport pickup is selected'),
  body('arrivalDate')
    .optional()
    .isISO8601()
    .withMessage('Arrival date must be a valid date'),
  body('arrivalTime')
    .optional()
    .isString()
    .withMessage('Arrival time has to be a string'),

  /* ----------------------- Car with driver (conditional) ----------------------- */
  body('carDays')
    .if(body('carWithDriver').equals('true'))
    .isNumeric()
    .withMessage('Car days is required and has to be a number'),
  body('passengerCount')
    .optional()
    .isNumeric()
    .withMessage('Passenger count has to be a number'),
  body('preferredVehicleType')
    .optional()
    .isString()
    .withMessage('Preferred vehicle type has to be a string'),

  /* ----------------------- Hotel (conditional) ----------------------- */
  body('checkInDate')
    .if(body('hotelReservation').equals('true'))
    .isISO8601()
    .withMessage('Check-in date is required when hotel reservation is selected'),
  body('checkOutDate').optional()
    .if(body('hotelReservation').equals('true'))
    .isISO8601()
    .withMessage('Check-out date is required when hotel reservation is selected'),
  body('numberOfGuests')
    .optional()
    .isNumeric()
    .withMessage('Number of guests has to be a number'),
  body('roomPreference')
    .optional()
    .isString()
    .withMessage('Room preference has to be a string'),

  /* ----------------------- Translator (conditional) ----------------------- */
  body('translatorLanguage')
    .if(body('translator').equals('true'))
    .isString()
    .withMessage('Language is required when translator is selected'),
  body('translatorDays')
    .optional()
    .isNumeric()
    .withMessage('Translator days has to be a number'),
  body('businessPurpose')
    .optional()
    .isString()
    .withMessage('Business purpose has to be a string'),

  validate,
  businessTripInquiry,
);

export default router;

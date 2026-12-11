import type { Request, Response } from 'express';
import type { BusinessTripInquiryData } from '../../utils/typeHelpers.js';
import { sendBusinessTripInquiry } from '../../utils/inquiryMail.js';
import asyncHandler from '../../utils/asyncHandler.js';

export const businessTripInquiry = asyncHandler(async (req: Request, res: Response) => {
  const b = req.body;

      const data: BusinessTripInquiryData = {
        /* shared contact */
        fullName: b.fullName,
        company: b.company,
        email: b.email,
        phone: b.phone,
        preferredContactMethod: b.preferredContactMethod,

        /* trip */
        destinationCountry: b.destinationCountry,
        travelDates: b.travelDates,
        travelStartDate: b.travelStartDate,
        travelEndDate: b.travelEndDate,

        /* toggles */
        airportPickup: b.airportPickup,
        carWithDriver: b.carWithDriver,
        hotelReservation: b.hotelReservation,
        translator: b.translator,

        /* airport pickup */
        arrivalAirport: b.arrivalAirport,
        flightNumber: b.flightNumber,
        arrivalDate: b.arrivalDate,
        arrivalTime: b.arrivalTime,

        /* car with driver */
        carDays: b.carDays,
        passengerCount: b.passengerCount,
        preferredVehicleType: b.preferredVehicleType,

        /* hotel */
        checkInDate: b.checkInDate,
        checkOutDate: b.checkOutDate,
        numberOfGuests: b.numberOfGuests,
        roomPreference: b.roomPreference,

        /* translator */
        translatorLanguage: b.translatorLanguage,
        translatorDays: b.translatorDays,
        businessPurpose: b.businessPurpose,
      };

      await sendBusinessTripInquiry(data);

      res.status(201).json({ code: 201 , message : "Request successfull" });


})

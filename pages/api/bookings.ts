// pages/api/bookings.ts
import type { NextApiRequest, NextApiResponse } from "next";

type BookingData = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  cardNumber: string;
  expirationDate: string;
  cvv: string;
  billingAddress: string;
  propertyName: string;
  totalPrice: number;
};

type ResponseData = {
  success: boolean;
  message: string;
  bookingId?: string;
  bookingData?: BookingData;
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  if (req.method === "POST") {
    try {
      const bookingData: BookingData = req.body;
      
      // Validate required fields
      if (!bookingData.firstName || !bookingData.lastName || !bookingData.email || !bookingData.phoneNumber) {
        return res.status(400).json({
          success: false,
          message: "Missing required fields"
        });
      }
      
      // Simulate successful booking
      const bookingId = `BOOK-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      res.status(201).json({
        success: true,
        message: "Booking confirmed successfully",
        bookingId: bookingId,
        bookingData: {
          ...bookingData,
          cardNumber: "****" + bookingData.cardNumber.slice(-4) // Don't return full card number
        }
      });
    } catch (error) {
      console.error("Booking error:", error);
      res.status(500).json({
        success: false,
        message: "Internal server error"
      });
    }
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).json({
      success: false,
      message: `Method ${req.method} Not Allowed`
    });
  }
}
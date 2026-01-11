import { useRouter } from 'next/router';
import BookingForm from "@/components/booking/BookingForm";
import OrderSummary from "@/components/booking/OrderSummary";
import CancellationPolicy from "@/components/booking/CancellationPolicy";
import { BookingDetails } from "@/interfaces/index";
import { PROPERTYLISTINGSAMPLE } from '@/constants';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function BookingPage() {
  const router = useRouter();
  const { 
    propertyName, 
    price, 
    image, 
    rating,
    city,
    country
  } = router.query;

  const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!router.isReady) return;
    
    const loadBookingDetails = () => {
      // Find the property from query or use default
      let propertyData;
      
      if (propertyName) {
        propertyData = PROPERTYLISTINGSAMPLE.find(p => 
          p.name === decodeURIComponent(propertyName as string)
        );
      }

      const details: BookingDetails = {
        propertyName: propertyData?.name || (propertyName as string) || "Villa Arrecife Beach House",
        price: propertyData?.price || Number(price) || 7500,
        bookingFee: 65,
        totalNights: 3,
        startDate: "24 August 2024",
        endDate: "27 August 2024",
        imageUrl: propertyData?.image || (image as string) || "https://images.unsplash.com/photo-1613977257363-707ba9348227",
        reviewScore: propertyData?.rating || Number(rating) || 4.76,
        reviewCount:  345, 
      };

      // Use setTimeout to avoid synchronous state update in effect
      setTimeout(() => {
        setBookingDetails(details);
        setLoading(false);
      }, 0);
    };

    loadBookingDetails();
  }, [router.isReady, propertyName, price, image, rating, city, country]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#008489] mb-4"></div>
          <p className="text-gray-600">Loading booking details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <Link 
          href={propertyName ? `/property/${encodeURIComponent(propertyName as string)}` : '/'}
          className="mb-6 flex items-center text-[#008489] hover:underline"
        >
          ← Back to property
        </Link>
        
        <h1 className="text-3xl font-bold mb-2">Complete Your Booking</h1>
        <p className="text-gray-600 mb-8">
          Booking: {bookingDetails?.propertyName} • {city || bookingDetails?.propertyName.includes("Bali") ? "Bali" : "Unknown"}, {country || "Indonesia"}
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Booking Form and Policies */}
          <div className="lg:col-span-2 space-y-8">
            <BookingForm />
            <CancellationPolicy />
          </div>
          
          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <OrderSummary bookingDetails={bookingDetails!} />
          </div>
        </div>
      </div>
    </div>
  );
}
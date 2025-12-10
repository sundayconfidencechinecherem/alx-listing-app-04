import { useRouter } from 'next/router';
import BookingForm from "@/components/booking/BookingForm";
import OrderSummary from "@/components/booking/OrderSummary";
import CancellationPolicy from "@/components/booking/CancellationPolicy";
import { BookingDetails } from "@/interfaces/index";
import { PROPERTYLISTINGSAMPLE } from '@/constants';
import Link from 'next/link';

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

  // Find the property from query or use default
  let propertyData;
  
  if (propertyName) {
    propertyData = PROPERTYLISTINGSAMPLE.find(p => 
      p.name === decodeURIComponent(propertyName as string)
    );
  }

  const bookingDetails: BookingDetails = {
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

  console.log("Booking page query params:", router.query);
  console.log("Property data found:", propertyData);
  console.log("Booking details:", bookingDetails);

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
          Booking: {bookingDetails.propertyName} • {city || propertyData?.address.city || "Bali"}, {country || propertyData?.address.country || "Indonesia"}
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Booking Form and Policies */}
          <div className="lg:col-span-2 space-y-8">
            <BookingForm />
            <CancellationPolicy />
          </div>
          
          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <OrderSummary bookingDetails={bookingDetails} />
          </div>
        </div>
      </div>
    </div>
  );
}
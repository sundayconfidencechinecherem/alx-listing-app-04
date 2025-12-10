import { BookingDetails } from '@/interfaces/index'; 
import Image from 'next/image';

interface OrderSummaryProps {
  bookingDetails: BookingDetails;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({ bookingDetails }) => {
  const subtotal = bookingDetails.price * bookingDetails.totalNights;
  const total = subtotal + bookingDetails.bookingFee;

  return (
    <div className="bg-white p-6 md:p-8 shadow-lg rounded-xl sticky top-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Review Order Details</h2>
      
      {/* Property Info */}
      <div className="flex items-start mb-6">
        <div className="w-24 h-24 md:w-32 md:h-32 relative flex-shrink-0">
          <Image
            src={bookingDetails.imageUrl}
            alt={bookingDetails.propertyName}
            fill
            className="object-cover rounded-lg"
          />
        </div>
        <div className="ml-4 md:ml-6">
          <h3 className="text-lg md:text-xl font-semibold text-gray-800">
            {bookingDetails.propertyName}
          </h3>
          <div className="flex items-center mt-2">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="ml-1 font-medium">{bookingDetails.reviewScore.toFixed(1)}</span>
              <span className="text-gray-500 ml-1">({bookingDetails.reviewCount} reviews)</span>
            </div>
          </div>
          <p className="text-gray-600 mt-2">
            {bookingDetails.startDate} - {bookingDetails.endDate}
          </p>
          <p className="text-gray-600">
            {bookingDetails.totalNights} night{bookingDetails.totalNights !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {/* Price Breakdown */}
      <div className="border-t border-b border-gray-200 py-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Price Breakdown</h3>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">${bookingDetails.price.toLocaleString()} × {bookingDetails.totalNights} nights</span>
            <span className="font-medium">${subtotal.toLocaleString()}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Booking Fee</span>
            <span className="font-medium">${bookingDetails.bookingFee}</span>
          </div>
        </div>
      </div>

      {/* Total */}
      <div className="py-6">
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold text-gray-800">Grand Total</span>
          <span className="text-2xl font-bold text-green-600">${total.toLocaleString()}</span>
        </div>
        <p className="text-gray-500 text-sm mt-2">Includes taxes and service fees</p>
      </div>

      {/* Additional Info */}
      <div className="pt-6 border-t border-gray-200">
        <div className="flex items-center text-gray-600 mb-2">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Check-in: After 3:00 PM</span>
        </div>
        <div className="flex items-center text-gray-600">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Check-out: Before 11:00 AM</span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
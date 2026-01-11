import { PropertyProps } from "@/interfaces/index";
import Image from 'next/image';
import Link from 'next/link';
import ReviewSection from "./ReviewSection";

const PropertyDetail: React.FC<{ property: PropertyProps }> = ({ property }) => {
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-4xl font-bold">{property.name}</h1>
      <div className="flex items-center space-x-2 mt-2">
        <span className="text-yellow-500">{property.rating} stars</span>
        <span>{property.address.city}, {property.address.country}</span>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="col-span-2 w-full h-96 relative">
          <Image
            src={property.image}
            alt={property.name}
            fill
            className="object-cover rounded-lg"
          />
        </div>
        {/* Add more images if available */}
      </div>

      {/* Description - Use existing properties */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Description</h2>
        <div className="bg-gray-50 p-6 rounded-lg">
          <p className="text-gray-700 leading-relaxed">
            Experience luxury at <span className="font-semibold">{property.name}</span>, 
            located in the beautiful <span className="font-semibold">{property.address.city}</span>, 
            <span className="font-semibold">{property.address.country}</span>. 
            This stunning property features {property.offers.bed} beds, {property.offers.shower} bathrooms, 
            and accommodates up to {property.offers.occupants} guests.
          </p>
          
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center">
              <span className="font-medium mr-2">Property Type:</span>
              <span>{property.category[0] || "Luxury Villa"}</span>
            </div>
            <div className="flex items-center">
              <span className="font-medium mr-2">Rating:</span>
              <span className="flex items-center">
                {property.rating} ★
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Amenities */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">What this place offers</h2>
        <div className="flex flex-wrap gap-3">
          {property.category.map((amenity, index) => (
            <span 
              key={index} 
              className="bg-blue-50 text-blue-700 px-4 py-2 rounded-full border border-blue-200"
            >
              {amenity}
            </span>
          ))}
        </div>
      </div>

      {/* Property Details */}
      <div className="mt-8 bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-2xl font-semibold mb-6">Property Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-bold text-lg">{property.offers.bed}</span>
            </div>
            <div>
              <p className="font-semibold">Beds</p>
              <p className="text-gray-600">{property.offers.bed} {property.offers.bed === "1" ? "bed" : "beds"}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 font-bold text-lg">{property.offers.shower}</span>
            </div>
            <div>
              <p className="font-semibold">Bathrooms</p>
              <p className="text-gray-600">{property.offers.shower} {property.offers.shower === "1" ? "bathroom" : "bathrooms"}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <span className="text-purple-600 font-bold text-lg">{property.offers.occupants}</span>
            </div>
            <div>
              <p className="font-semibold">Occupants</p>
              <p className="text-gray-600">Sleeps {property.offers.occupants}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Price Info */}
      <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-6">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-2xl font-bold text-green-700">${property.price}<span className="text-lg font-normal text-gray-600"> / night</span></p>
            {property.discount && (
              <p className="text-green-600 mt-1">
                Special offer: <span className="font-semibold">{property.discount}% discount</span> available
              </p>
            )}
          </div>
          {/* Updated Book Now button with Link */}
          <Link 
            href={{
              pathname: '/booking',
              query: {
                propertyName: property.name,
                price: property.price,
                image: property.image,
                rating: property.rating,
                city: property.address.city,
                country: property.address.country
              }
            }}
            className="inline-block"
          >
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition transform hover:scale-105">
              Book Now
            </button>
          </Link>
        </div>
      </div>
  <ReviewSection propertyId={property.name} />
    </div>
  );
};

export default PropertyDetail;
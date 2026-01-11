// pages/api/properties/[id].ts
import type { NextApiRequest, NextApiResponse } from "next";
import { PROPERTYLISTINGSAMPLE } from "@/constants";

type Property = {
  name: string;
  address: {
    state: string;
    city: string;
    country: string;
  };
  rating: number;
  category: string[];
  price: number;
  offers: {
    bed: string;
    shower: string;
    occupants: string;
  };
  image: string;
  discount: string;
  amenities: string[];
};

// Define error response type
type ErrorResponse = {
  error: string;
  requestedId?: string; // Optional field
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Property | ErrorResponse>
) {
  if (req.method === "GET") {
    const { id } = req.query;
    
    //console.log('API: Looking for property with ID:', id);
    
    if (!id || id === "undefined") {
      return res.status(400).json({ error: "Property ID is required" });
    }
    
    // Decode the ID
    const decodedId = decodeURIComponent(id as string);
    //console.log('API: Decoded ID:', decodedId);
    
    // Find property by name (case-insensitive search)
    const property = PROPERTYLISTINGSAMPLE.find(p => 
      p.name.toLowerCase() === decodedId.toLowerCase() ||
      p.name.replace(/%20/g, ' ').toLowerCase() === decodedId.toLowerCase()
    );
    
    //console.log('API: Found property:', property ? 'Yes' : 'No');
    
    if (property) {
      //console.log('API: Returning property:', property.name);
      return res.status(200).json(property);
    } else {
      //console.log('API: Property not found');
      return res.status(404).json({ 
        error: "Property not found",
        requestedId: decodedId
      });
    }
  } else {
    res.setHeader("Allow", ["GET"]);
    res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }
}
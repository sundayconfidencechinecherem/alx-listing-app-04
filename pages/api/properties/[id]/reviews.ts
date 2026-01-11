// pages/api/properties/[id]/reviews.ts
import type { NextApiRequest, NextApiResponse } from "next";
import { ReviewProps } from "@/interfaces";

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ReviewProps[] | { error: string }>
) {
  if (req.method === "GET") {
    const { id } = req.query;
    
    // Mock reviews data - in a real app, you would fetch from a database
    const mockReviews: ReviewProps[] = [
      {
        id: "1",
        name: "Alex Johnson",
        avatar: "https://i.pravatar.cc/150?img=1",
        rating: 5,
        comment: "Absolutely stunning property! The views were breathtaking and the amenities exceeded our expectations. The host was incredibly responsive and helpful throughout our stay. We'll definitely be back!",
        date: "2024-01-15"
      },
      {
        id: "2",
        name: "Maria Garcia",
        avatar: "https://i.pravatar.cc/150?img=5",
        rating: 4,
        comment: "Great location and very comfortable stay. The property was clean and well-maintained. The kitchen had everything we needed. The only minor issue was the wifi was a bit slow in the evenings.",
        date: "2024-01-10"
      },
      {
        id: "3",
        name: "David Chen",
        avatar: "https://i.pravatar.cc/150?img=8",
        rating: 5,
        comment: "Perfect for our family vacation! The kids loved the pool and the adults enjoyed the peaceful surroundings. The property manager was very attentive and made sure we had everything we needed.",
        date: "2024-01-05"
      },
      {
        id: "4",
        name: "Sarah Williams",
        avatar: "https://i.pravatar.cc/150?img=11",
        rating: 4,
        comment: "Beautiful decor and very comfortable beds. The location was convenient with easy access to local attractions. Would recommend to anyone looking for a relaxing getaway.",
        date: "2024-01-02"
      },
      {
        id: "5",
        name: "Michael Brown",
        avatar: "https://i.pravatar.cc/150?img=3",
        rating: 5,
        comment: "This was our second time staying here and it was just as wonderful as the first! The property is meticulously maintained and the views are incredible. Can't wait to return!",
        date: "2023-12-28"
      }
    ];
    
    // You could filter reviews by property ID if needed
    // For now, return all mock reviews for any property
    
    res.status(200).json(mockReviews);
  } else {
    res.setHeader("Allow", ["GET"]);
    res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }
}
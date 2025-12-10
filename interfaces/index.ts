export interface ReviewProps {
  id?: string;
  name: string;
  avatar: string;
  rating: number;
  comment: string;
  date?: string;
}

export interface PropertyProps {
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
  amenities: AmenityType[];
  description?: string;
  reviews?: ReviewProps[]; 
}

export interface BookingDetails {
  propertyName: string;
  price: number;
  bookingFee: number;
  totalNights: number;
  startDate: string;
  endDate: string;
  imageUrl: string;
  reviewScore: number;
  reviewCount: number;
}

export type AmenityType = 
| 'wifi'
| 'pool'
| 'kitchen'
| 'bed'
| 'bathroom'
| 'people'
| 'person'

export interface CardProps {
    title: string;
    description: string;
    imageUrl: string;
    price: number;
    rating: number;
    amenities: AmenityType[];
    location: string;
}

export interface ButtonProps {
  text: string;
  onClick: () => void;
  size?: 'small' | 'medium' | 'large' | 'xlarge';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}



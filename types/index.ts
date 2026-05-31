export interface Property {
  id: string;
  name: string;
  city: string;
  address: string;
  price_per_month: number;
  rating: number;
  total_ratings: number;
  gender: "male" | "female" | "any";
  image_url: string;
  amenities: string[];
  description: string;
  created_at: string;
}

export interface LikedProperty {
  id: string;
  user_id: string;
  property_id: string;
  properties?: Property;
}

export interface User {
  id: string;
  email: string;
  user_metadata: {
    full_name?: string;
  };
}

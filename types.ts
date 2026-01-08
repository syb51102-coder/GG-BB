
export interface CoffeeProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  image: string;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
}

export interface RecommendationResponse {
  coffeeType: string;
  explanation: string;
  flavorProfile: string[];
}


export interface ScooterModel {
  id: string;
  name: string;
  image: string;
  range: string;
  topSpeed: string;
  chargeTime: string;
  price: string;
  userType: string;
  description: string;
  featured?: boolean;
}

export interface FeatureItem {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  avatar: string;
}

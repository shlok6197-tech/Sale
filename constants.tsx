
import { ScooterModel, FeatureItem } from './types';

export const SCOOTERS: ScooterModel[] = [
  {
    id: 'legend-s',
    name: 'Wego Legend S',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800',
    range: '120 km',
    topSpeed: '85 km/h',
    chargeTime: '4.5 hrs',
    price: '₹98,000*',
    userType: 'Office Commuters',
    description: 'The ultimate city cruiser for professionals seeking efficiency and style.',
    featured: true
  },
  {
    id: 'eco-plus',
    name: 'Wego Eco Plus',
    image: 'https://images.unsplash.com/photo-1591438676302-58ee8a86011e?auto=format&fit=crop&q=80&w=800',
    range: '85 km',
    topSpeed: '45 km/h',
    chargeTime: '3.5 hrs',
    price: '₹65,000*',
    userType: 'Students',
    description: 'Affordable, compact, and perfect for the young generation.'
  },
  {
    id: 'delivery-pro',
    name: 'Wego Deliver X',
    image: 'https://images.unsplash.com/photo-1611002231972-0949b11a56d1?auto=format&fit=crop&q=80&w=800',
    range: '150 km',
    topSpeed: '60 km/h',
    chargeTime: '5 hrs',
    price: '₹1,05,000*',
    userType: 'Delivery Riders',
    description: 'High payload capacity and dual battery support for maximum uptime.'
  }
];

export const FEATURES: FeatureItem[] = [
  {
    id: 1,
    title: 'Zero Emissions',
    description: 'Contribution to Dehradun\'s clean air with every ride.',
    icon: 'Leaf'
  },
  {
    id: 2,
    title: 'Cost Efficient',
    description: 'Running cost as low as ₹0.15 per kilometer.',
    icon: 'CircleDollarSign'
  },
  {
    id: 3,
    title: 'Smart Tech',
    description: 'App connectivity, anti-theft, and remote diagnostics.',
    icon: 'Smartphone'
  },
  {
    id: 4,
    title: 'Local Service',
    description: '24/7 dedicated support right here in Nalapani Chock.',
    icon: 'Wrench'
  }
];

export const IMAGES = {
    HERO_SCOOTER: "https://images.unsplash.com/photo-1620055375841-7667232252a1?auto=format&fit=crop&q=80&w=1200",
    SHOWROOM: "https://images.unsplash.com/photo-1603732551658-5fabbafa84eb?auto=format&fit=crop&q=80&w=1200",
    URBAN_RIDE: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=1200",
    TECH_DETAIL: "https://images.unsplash.com/photo-1542352822-774075b63013?auto=format&fit=crop&q=80&w=1200"
};

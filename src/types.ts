export interface ColorTheme {
  id: string;
  name: string;
  vibe: string;
  primary: string;       // main brand green
  secondary: string;     // dark charcoal/slate for headings/bg
  accent: string;        // warm clay/earth tone
  bgLight: string;       // off-white page background
  bgDark: string;        // dark header/card background
  textDark: string;      // charcoal text
  textLight: string;     // off-white text
  borderCol: string;     // subtle border color
}

export interface WebsiteBlock {
  id: string;
  label: string;         // name of the block (e.g. Block 1: Hero-Bereich)
  title: string;
  subtitle: string;
  description?: string;
  ctaText?: string;
  ctaTextSec?: string;
}

export interface LandscapingService {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface LandscapingProject {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  beforeImageUrl?: string;
  afterImageUrl?: string;
}

export interface LeadRequest {
  id: string;
  service: string;
  gardenSize: string;
  timeframe: string;
  name: string;
  phone: string;
  email: string;
  status: 'new' | 'viewed' | 'approved';
  timestamp: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  locationOrProject: string;
  rating: number;
  dateTag: string;
  text: string;
  reviewUrl?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'client' | 'agent';
  text: string;
  time: string;
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  isVeg: boolean;
  rating: number;
  category: string;
  description: string;
  image: string;
  bestseller?: boolean;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisines: string[];
  rating: number;
  deliveryTime: number; // minutes
  costForTwo: number;
  area: string;
  offerText: string;
  isPureVeg: boolean;
  isChain?: boolean;
  image: string;
  menu: MenuItem[];
}

export interface StudentUser {
  id: string;
  name: string;
  hostel: string;
  avatarColor: string;
  initials: string;
  avatarUrl: string;
}

export interface PoolCartItem {
  menuItem: MenuItem;
  quantity: number;
  addedByUserId: string;
}

export interface PoolMember {
  user: StudentUser;
  paid: boolean;
  joinedAt: string;
}

export interface Pool {
  id: string;
  restaurantId: string;
  restaurantName: string;
  restaurantImage: string;
  cuisine: string;
  isPureVeg: boolean;
  hostel: string;
  dropPoint: string;
  creatorId: string;
  members: PoolMember[];
  maxMembers: number;
  closesInSeconds: number;
  originalDeliveryFee: number;
  items: PoolCartItem[];
  status: 'open' | 'closing_soon' | 'almost_full' | 'closed';
}

export interface Offer {
  id: string;
  title: string;
  subtitle: string;
  code: string;
  badge: string;
  gradient: string;
  image: string;
}

export interface DineoutSlot {
  time: string;
  availableTables: number;
  discount: string;
}

export interface OrderTracking {
  orderId: string;
  restaurantName: string;
  dropPoint: string;
  partnerName: string;
  partnerPhone: string;
  partnerRating: number;
  batchCount: number;
  tripsSaved: number;
  etaMinutes: number;
  currentStep: number; // 0..4
  steps: { label: string; time: string; detail: string }[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: string;
  color: string;
}

export interface BudgetBhaiItem {
  menuItem: MenuItem;
  restaurantId: string;
  restaurantName: string;
  quantity: number;
}

export interface BudgetBhaiPlan {
  summary: string;
  budget: number;
  totalCost: number;
  deliveryFee: number;
  savings: number;
  peopleCount: number;
  items: BudgetBhaiItem[];
  thinkingSteps: string[];
  usedMcpTools: string[];
}

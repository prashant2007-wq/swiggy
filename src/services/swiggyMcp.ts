import { RESTAURANTS, STUDENT_OFFERS } from '../data/mockData';
import type {
  BudgetBhaiItem,
  BudgetBhaiPlan,
  DineoutSlot,
  MenuItem,
  Offer,
  OrderTracking,
  Restaurant,
} from '../types';

export type McpMode = 'mock' | 'live';

const MCP_ENDPOINT = import.meta.env.VITE_SWIGGY_MCP_URL as string | undefined;
const MCP_KEY = import.meta.env.VITE_SWIGGY_MCP_KEY as string | undefined;

async function tryLiveMcp<T>(toolName: string, args: Record<string, unknown>, mode: McpMode): Promise<T | null> {
  if (mode !== 'live' || !MCP_ENDPOINT) return null;
  try {
    const res = await fetch(`${MCP_ENDPOINT}/tools/${toolName}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(MCP_KEY ? { Authorization: `Bearer ${MCP_KEY}` } : {}),
      },
      body: JSON.stringify(args),
      signal: AbortSignal.timeout(3500),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function searchRestaurants(
  query: string,
  location: string,
  mode: McpMode = 'mock'
): Promise<Restaurant[]> {
  const live = await tryLiveMcp<Restaurant[]>('searchRestaurants', { query, location }, mode);
  if (live) return live;

  const q = query.trim().toLowerCase();
  if (!q) return RESTAURANTS;
  return RESTAURANTS.filter(
    (r) =>
      r.name.toLowerCase().includes(q) ||
      r.cuisines.some((c) => c.toLowerCase().includes(q)) ||
      r.menu.some((m) => m.name.toLowerCase().includes(q))
  );
}

export async function getMenu(restaurantId: string, mode: McpMode = 'mock'): Promise<MenuItem[]> {
  const live = await tryLiveMcp<MenuItem[]>('getMenu', { restaurantId }, mode);
  if (live) return live;

  const rest = RESTAURANTS.find((r) => r.id === restaurantId);
  return rest ? rest.menu : [];
}

export async function buildCart(
  items: { menuItem: MenuItem; quantity: number }[],
  mode: McpMode = 'mock'
): Promise<{
  itemsTotal: number;
  deliveryFee: number;
  pooledDeliveryFee: number;
  taxes: number;
  grandTotal: number;
  savings: number;
}> {
  const live = await tryLiveMcp<{
    itemsTotal: number;
    deliveryFee: number;
    pooledDeliveryFee: number;
    taxes: number;
    grandTotal: number;
    savings: number;
  }>('buildCart', { items: items.map((i) => ({ id: i.menuItem.id, qty: i.quantity })) }, mode);
  if (live) return live;

  const itemsTotal = items.reduce((sum, i) => sum + i.menuItem.price * i.quantity, 0);
  const deliveryFee = 49;
  const pooledDeliveryFee = itemsTotal >= 149 ? 0 : 12;
  const taxes = Math.round(itemsTotal * 0.05);
  const savings = deliveryFee - pooledDeliveryFee + (itemsTotal > 150 ? 25 : 0);
  return {
    itemsTotal,
    deliveryFee,
    pooledDeliveryFee,
    taxes,
    grandTotal: itemsTotal + pooledDeliveryFee + taxes,
    savings,
  };
}

export async function getOffers(location: string, mode: McpMode = 'mock'): Promise<Offer[]> {
  const live = await tryLiveMcp<Offer[]>('getOffers', { location }, mode);
  if (live) return live;
  return STUDENT_OFFERS;
}

export async function getDineoutSlots(
  restaurantId: string,
  date: string,
  mode: McpMode = 'mock'
): Promise<DineoutSlot[]> {
  const live = await tryLiveMcp<DineoutSlot[]>('getDineoutSlots', { restaurantId, date }, mode);
  if (live) return live;

  return [
    { time: '6:30 PM', availableTables: 4, discount: '20% Off + Student ID' },
    { time: '7:30 PM', availableTables: 3, discount: '25% Off Early Bird' },
    { time: '8:30 PM', availableTables: 2, discount: '20% Off + Free Mocktail' },
    { time: '9:30 PM', availableTables: 5, discount: '15% Off Group Table' },
  ];
}

export async function trackOrder(orderId: string, mode: McpMode = 'mock'): Promise<OrderTracking> {
  const live = await tryLiveMcp<OrderTracking>('trackOrder', { orderId }, mode);
  if (live) return live;

  return {
    orderId,
    restaurantName: "Domino's Pizza • Pool #482",
    dropPoint: 'Boys Hostel 3, Campus Gate 2',
    partnerName: 'Rakesh Kumar',
    partnerPhone: '+91 98XXX-42190',
    partnerRating: 4.9,
    batchCount: 5,
    tripsSaved: 4,
    etaMinutes: 9,
    currentStep: 2,
    steps: [
      { label: 'Pool closed', time: '11:04 PM', detail: '5 hostel mates locked in • Delivery FREE' },
      { label: 'Restaurant preparing', time: '11:07 PM', detail: 'Freshly baking 5 pooled orders' },
      { label: 'Picked up', time: '11:16 PM', detail: 'Rakesh is heading to Campus Gate 2' },
      { label: 'At Gate 2', time: 'ETA 11:25 PM', detail: 'Meet at Gate 2 security booth' },
      { label: 'Delivered', time: 'Pending', detail: 'Collect your tagged bag' },
    ],
  };
}

export async function generateBudgetBhaiPlan(
  prompt: string,
  location: string,
  mode: McpMode = 'mock',
  options?: { makeCheaper?: boolean; swapSeed?: number }
): Promise<BudgetBhaiPlan> {
  const lower = prompt.toLowerCase();
  const budgetMatch = prompt.match(/₹?\s*(\d{2,4})/);
  let budget = budgetMatch ? parseInt(budgetMatch[1], 10) : 200;
  if (options?.makeCheaper) {
    budget = Math.max(99, Math.round(budget * 0.8));
  }

  const vegOnly = lower.includes('veg') && !lower.includes('non-veg') && !lower.includes('chicken');
  const peopleMatch = prompt.match(/(\d+)\s*(people|ppl|friends|log|mates)/i);
  const peopleCount = peopleMatch ? parseInt(peopleMatch[1], 10) : lower.includes('5') ? 5 : lower.includes('2') ? 2 : 1;

  // Determine search query from mood/keywords
  let query = '';
  if (lower.includes('protein') || lower.includes('gym') || lower.includes('healthy')) query = 'protein';
  else if (lower.includes('birthday') || lower.includes('treat') || lower.includes('party') || lower.includes('pizza')) query = 'pizza';
  else if (lower.includes('chai') || lower.includes('samosa') || lower.includes('tea')) query = 'chai';
  else if (lower.includes('momo') || lower.includes('late night') || lower.includes('craving')) query = 'momo';
  else if (lower.includes('biryani')) query = 'biryani';
  else if (lower.includes('dosa') || lower.includes('south')) query = 'dosa';

  const restaurants = await searchRestaurants(query, location, mode);
  const poolCandidates = restaurants.length > 0 ? restaurants : RESTAURANTS;
  const chosenRest = poolCandidates[(options?.swapSeed ?? 0) % poolCandidates.length];
  const menu = await getMenu(chosenRest.id, mode);
  const offers = await getOffers(location, mode);

  const filtered = menu
    .filter((m) => (vegOnly ? m.isVeg : true))
    .sort((a, b) => {
      const aIsMain = !['Sides', 'Beverages', 'Desserts'].includes(a.category);
      const bIsMain = !['Sides', 'Beverages', 'Desserts'].includes(b.category);
      if (aIsMain !== bIsMain) return aIsMain ? -1 : 1;
      return a.price - b.price;
    });

  const selected: BudgetBhaiItem[] = [];
  let running = 0;

  // Pick items greedily to fit nicely under budget
  const startOffset = (options?.swapSeed ?? 0) % Math.max(1, filtered.length - 1);
  const rotated = [...filtered.slice(startOffset), ...filtered.slice(0, startOffset)];

  for (const item of rotated) {
    if (running + item.price <= budget && selected.length < Math.max(2, peopleCount + 1)) {
      selected.push({
        menuItem: item,
        restaurantId: chosenRest.id,
        restaurantName: chosenRest.name,
        quantity: 1,
      });
      running += item.price;
    }
  }

  if (selected.length === 0 && filtered.length > 0) {
    selected.push({
      menuItem: filtered[0],
      restaurantId: chosenRest.id,
      restaurantName: chosenRest.name,
      quantity: 1,
    });
  }

  const cartCalc = await buildCart(
    selected.map((s) => ({ menuItem: s.menuItem, quantity: s.quantity })),
    mode
  );

  const remaining = Math.max(0, budget - cartCalc.itemsTotal);
  const thinkingSteps = [
    `Searching Swiggy MCP restaurants near ${location}...`,
    `Scanning ${chosenRest.name} menu (${vegOnly ? 'Pure Veg filter' : 'All items'})...`,
    `Applying ${offers[0]?.code ?? 'NIGHTPOOL'} & pooling delivery fee to ₹0...`,
    `Locked ${selected.length} items at ₹${cartCalc.itemsTotal} (₹${remaining} under budget)!`,
  ];

  return {
    summary: `Sorted, boss! Found a killer ${vegOnly ? 'veg ' : ''}combo from ${chosenRest.name} for ${peopleCount} ${peopleCount > 1 ? 'people' : 'person'}. Pooling saves you ₹${cartCalc.savings} on delivery & fees.`,
    budget,
    totalCost: cartCalc.itemsTotal,
    deliveryFee: cartCalc.pooledDeliveryFee,
    savings: cartCalc.savings,
    peopleCount,
    items: selected,
    thinkingSteps,
    usedMcpTools: ['searchRestaurants', 'getMenu', 'getOffers', 'buildCart'],
  };
}

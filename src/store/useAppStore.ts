import { create } from 'zustand';
import {
  CAMPUS_LOCATIONS,
  INITIAL_BADGES,
  INITIAL_POOLS,
  RESTAURANTS,
  STUDENTS,
  calculatePoolFee,
} from '../data/mockData';
import type { McpMode } from '../services/swiggyMcp';
import type { Badge, MenuItem, Pool } from '../types';

export interface ToastItem {
  id: string;
  message: string;
  subtext?: string;
  type?: 'info' | 'success' | 'pool';
}

interface AppState {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  location: string;
  setLocation: (loc: string) => void;
  mcpMode: McpMode;
  toggleMcpMode: () => void;

  pools: Pool[];
  activePoolId: string;
  setActivePoolId: (id: string) => void;
  joinPool: (poolId: string, userId?: string) => void;
  simulateRandomJoin: () => void;
  createPool: (payload: {
    restaurantId: string;
    dropPoint: string;
    closesInMinutes: number;
  }) => string;
  addItemToPool: (poolId: string, item: MenuItem, userId?: string) => void;
  updatePoolItemQty: (poolId: string, itemId: string, delta: number, userId?: string) => void;
  markMemberPaid: (poolId: string, userId: string) => void;

  splitMode: 'equal' | 'itemized';
  setSplitMode: (mode: 'equal' | 'itemized') => void;

  toasts: ToastItem[];
  addToast: (toast: Omit<ToastItem, 'id'>) => void;
  dismissToast: (id: string) => void;

  cartBounceKey: number;
  triggerCartBounce: () => void;

  streakCount: number;
  walletBalance: number;
  badges: Badge[];
  incrementStreak: () => void;

  demoMode: boolean;
  demoStep: number;
  setDemoMode: (active: boolean) => void;
  setDemoStep: (step: number) => void;
}

const initialTheme = (): 'light' | 'dark' => {
  if (typeof window === 'undefined') return 'light';
  const saved = localStorage.getItem('swiggy-pool-theme');
  if (saved === 'dark' || saved === 'light') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export const useAppStore = create<AppState>((set, get) => ({
  theme: initialTheme(),
  toggleTheme: () =>
    set((state) => {
      const next = state.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem('swiggy-pool-theme', next);
      document.documentElement.classList.toggle('dark', next === 'dark');
      document.documentElement.style.colorScheme = next;
      return { theme: next };
    }),

  location: CAMPUS_LOCATIONS[0],
  setLocation: (location) => set({ location }),

  mcpMode: 'mock',
  toggleMcpMode: () =>
    set((state) => ({ mcpMode: state.mcpMode === 'mock' ? 'live' : 'mock' })),

  pools: INITIAL_POOLS,
  activePoolId: INITIAL_POOLS[0].id,
  setActivePoolId: (activePoolId) => set({ activePoolId }),

  joinPool: (poolId, userId = 'u1') => {
    const user = STUDENTS.find((s) => s.id === userId) ?? STUDENTS[0];
    set((state) => ({
      pools: state.pools.map((p) => {
        if (p.id !== poolId) return p;
        if (p.members.some((m) => m.user.id === user.id)) return p;
        const updatedMembers = [...p.members, { user, paid: false, joinedAt: 'Just now' }];
        return {
          ...p,
          members: updatedMembers,
          status: updatedMembers.length >= p.maxMembers - 1 ? 'almost_full' : p.status,
        };
      }),
      activePoolId: poolId,
    }));
  },

  simulateRandomJoin: () => {
    const state = get();
    const openPools = state.pools.filter((p) => p.members.length < p.maxMembers);
    if (openPools.length === 0) return;
    const pool = openPools[Math.floor(Math.random() * openPools.length)];
    const existingIds = new Set(pool.members.map((m) => m.user.id));
    const candidates = STUDENTS.filter((s) => s.id !== 'u1' && !existingIds.has(s.id));
    if (candidates.length === 0) return;

    const joiner = candidates[Math.floor(Math.random() * candidates.length)];
    const rest = RESTAURANTS.find((r) => r.id === pool.restaurantId);
    const randomMenuItem = rest ? rest.menu[Math.floor(Math.random() * rest.menu.length)] : null;

    const prevFee = calculatePoolFee(pool.members.length, pool.originalDeliveryFee);
    const nextFee = calculatePoolFee(pool.members.length + 1, pool.originalDeliveryFee);

    set((s) => ({
      pools: s.pools.map((p) => {
        if (p.id !== pool.id) return p;
        return {
          ...p,
          members: [...p.members, { user: joiner, paid: false, joinedAt: 'Just now' }],
          items: randomMenuItem
            ? [...p.items, { menuItem: randomMenuItem, quantity: 1, addedByUserId: joiner.id }]
            : p.items,
        };
      }),
    }));

    const feeMsg =
      nextFee === 0 && prevFee > 0
        ? 'Delivery fee dropped to FREE! 🎉'
        : nextFee < prevFee
        ? `Delivery fee dropped to ₹${nextFee}`
        : `${pool.members.length + 1} of ${pool.maxMembers} joined`;

    get().addToast({
      message: `${joiner.name} from ${joiner.hostel} joined ${pool.restaurantName}`,
      subtext: feeMsg,
      type: 'pool',
    });
  },

  createPool: ({ restaurantId, dropPoint, closesInMinutes }) => {
    const rest = RESTAURANTS.find((r) => r.id === restaurantId) ?? RESTAURANTS[0];
    const newId = `pool-${Date.now()}`;
    const hostel = dropPoint.split(',')[0] || 'Boys Hostel 3';
    const newPool: Pool = {
      id: newId,
      restaurantId: rest.id,
      restaurantName: rest.name,
      restaurantImage: rest.image,
      cuisine: rest.cuisines.slice(0, 2).join(' • '),
      isPureVeg: rest.isPureVeg,
      hostel,
      dropPoint,
      creatorId: 'u1',
      members: [{ user: STUDENTS[0], paid: false, joinedAt: 'Just now' }],
      maxMembers: 5,
      closesInSeconds: closesInMinutes * 60,
      originalDeliveryFee: 49,
      items: [],
      status: 'open',
    };
    set((state) => ({
      pools: [newPool, ...state.pools],
      activePoolId: newId,
    }));
    get().addToast({
      message: `Pool started for ${rest.name}!`,
      subtext: `Share link with ${hostel} mates to drop delivery to FREE`,
      type: 'success',
    });
    return newId;
  },

  addItemToPool: (poolId, item, userId = 'u1') => {
    const user = STUDENTS.find((s) => s.id === userId) ?? STUDENTS[0];
    set((state) => ({
      pools: state.pools.map((p) => {
        if (p.id !== poolId) return p;
        const hasMember = p.members.some((m) => m.user.id === user.id);
        const members = hasMember
          ? p.members
          : [...p.members, { user, paid: false, joinedAt: 'Just now' }];

        const existingIdx = p.items.findIndex(
          (i) => i.menuItem.id === item.id && i.addedByUserId === user.id
        );
        const items =
          existingIdx >= 0
            ? p.items.map((i, idx) =>
                idx === existingIdx ? { ...i, quantity: i.quantity + 1 } : i
              )
            : [...p.items, { menuItem: item, quantity: 1, addedByUserId: user.id }];

        return { ...p, members, items };
      }),
      cartBounceKey: state.cartBounceKey + 1,
    }));
  },

  updatePoolItemQty: (poolId, itemId, delta, userId = 'u1') => {
    set((state) => ({
      pools: state.pools.map((p) => {
        if (p.id !== poolId) return p;
        const items = p.items
          .map((i) => {
            if (i.menuItem.id === itemId && i.addedByUserId === userId) {
              return { ...i, quantity: i.quantity + delta };
            }
            return i;
          })
          .filter((i) => i.quantity > 0);
        return { ...p, items };
      }),
      cartBounceKey: state.cartBounceKey + 1,
    }));
  },

  markMemberPaid: (poolId, userId) => {
    set((state) => ({
      pools: state.pools.map((p) => {
        if (p.id !== poolId) return p;
        return {
          ...p,
          members: p.members.map((m) => (m.user.id === userId ? { ...m, paid: true } : m)),
        };
      }),
    }));
  },

  splitMode: 'itemized',
  setSplitMode: (splitMode) => set({ splitMode }),

  toasts: [],
  addToast: (toast) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    set((state) => ({ toasts: [...state.toasts.slice(-3), { ...toast, id }] }));
    setTimeout(() => {
      get().dismissToast(id);
    }, 4200);
  },
  dismissToast: (id) =>
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),

  cartBounceKey: 0,
  triggerCartBounce: () => set((s) => ({ cartBounceKey: s.cartBounceKey + 1 })),

  streakCount: 2,
  walletBalance: 145,
  badges: INITIAL_BADGES,
  incrementStreak: () =>
    set((state) => ({
      streakCount: Math.min(3, state.streakCount + 1),
      walletBalance: state.walletBalance + 35,
    })),

  demoMode: false,
  demoStep: 0,
  setDemoMode: (demoMode) => set({ demoMode, demoStep: demoMode ? 0 : 0 }),
  setDemoStep: (demoStep) => set({ demoStep }),
}));

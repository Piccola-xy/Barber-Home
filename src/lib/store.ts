import { create } from 'zustand';
import { User, Booking, Barber } from '../types';
import { MOCK_BOOKINGS, CURRENT_USER } from './data';

interface AppState {
    user: User | null;
    hasCompletedOnboarding: boolean;
    bookings: Booking[];
    favorites: string[]; // List of barber IDs
    notifications: number;

    // Actions
    login: (phone: string) => void;
    updateUser: (data: Partial<User>) => void;
    logout: () => void;
    completeOnboarding: () => void;
    addBooking: (booking: Booking) => void;
    toggleFavorite: (barberId: string) => void;
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    activeFilter: string;
    setActiveFilter: (filter: string) => void;
}

export const useStore = create<AppState>((set) => ({
    user: null, // Start logged out for onboarding flow
    hasCompletedOnboarding: false,
    bookings: MOCK_BOOKINGS, // Pre-load mock bookings
    favorites: [],
    notifications: 2,
    searchQuery: '',
    activeFilter: 'All',

    login: (phone: string) => set({
        user: { ...CURRENT_USER, phone }, // Mock login returns the mock user but updates phone if needed
    }),

    updateUser: (data) => set((state) => ({
        user: state.user ? { ...state.user, ...data } : null
    })),

    logout: () => set({ user: null, hasCompletedOnboarding: false }), // Reset onboarding too for demo purposes logic

    completeOnboarding: () => set({ hasCompletedOnboarding: true }),

    addBooking: (booking) => set((state) => ({
        bookings: [booking, ...state.bookings]
    })),

    toggleFavorite: (barberId) => set((state) => {
        const isFav = state.favorites.includes(barberId);
        return {
            favorites: isFav
                ? state.favorites.filter(id => id !== barberId)
                : [...state.favorites, barberId]
        };
    }),

    setSearchQuery: (query) => set({ searchQuery: query }),
    setActiveFilter: (filter) => set({ activeFilter: filter }),
}));

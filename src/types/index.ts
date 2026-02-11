export interface Review {
    id: string;
    userId: string;
    userName: string;
    userAvatar?: string;
    rating: number;
    text: string;
    date: string;
}

export interface Service {
    id: string;
    name: string;
    duration: number; // in minutes
    price: number;
}

export interface Barber {
    id: string;
    name: string;
    photo: string; // URL or require path
    rating: number;
    reviewCount: number;
    distance: number; // in km
    price: number; // Base price or starting price
    specialties: string[];
    verified: boolean;
    online: boolean; // or last seen
    about?: string;
    services: Service[];
    reviews: Review[];
    location: {
        lat: number;
        lng: number;
        address?: string;
    };
}

export interface Booking {
    id: string;
    barberId: string;
    userId: string;
    serviceId: string;
    date: string; // ISO date YYYY-MM-DD
    time: string; // HH:mm
    locationType: 'home' | 'shop';
    status: 'upcoming' | 'completed' | 'cancelled';
    totalPrice: number;
    barberName?: string; // For display convenience
    barberPhoto?: string;
    serviceName?: string;
}

export interface User {
    id: string;
    name: string;
    phone: string;
    avatar?: string;
}

export interface ChatMessage {
    id: string;
    text: string;
    sender: 'user' | 'barber';
    timestamp: string; // ISO
}

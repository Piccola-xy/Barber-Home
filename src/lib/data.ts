import { Barber, Booking, User, ChatMessage } from '../types';

export const CURRENT_USER: User = {
    id: 'u1',
    name: 'Karim',
    phone: '+213 6 00 00 00 00',
    avatar: 'https://i.pravatar.cc/150?u=Karim',
};

export const MOCK_BARBERS: Barber[] = [
    {
        id: 'b1',
        name: 'Ahmed Benali',
        photo: 'https://i.pravatar.cc/300?u=b1',
        rating: 4.9,
        reviewCount: 124,
        distance: 0.8,
        price: 2500, // DZD (using numbers as cents or smallest unit? Let's use currency value directly for simplicity: 2500 DZD)
        specialties: ['Fades', 'Beard Trim'],
        verified: true,
        online: true,
        about: 'Professional barber with 10 years of experience. I specialize in modern cuts and classic shaves.',
        location: { lat: 36.75, lng: 3.05 },
        services: [
            { id: 's1', name: 'Haircut', duration: 30, price: 1500 },
            { id: 's2', name: 'Beard Trim', duration: 15, price: 800 },
            { id: 's3', name: 'Full Service', duration: 45, price: 2500 },
        ],
        reviews: [
            { id: 'r1', userId: 'u2', userName: 'Samir', rating: 5, text: 'Best cut in town!', date: '2023-10-15' },
            { id: 'r2', userId: 'u3', userName: 'Yacine', rating: 4, text: 'Great service, but a bit pricey.', date: '2023-10-10' },
        ],
    },
    {
        id: 'b2',
        name: 'Reda FadeMaster',
        photo: 'https://i.pravatar.cc/300?u=b2',
        rating: 4.7,
        reviewCount: 89,
        distance: 1.5,
        price: 1800,
        specialties: ['Hair Design', 'Kids'],
        verified: false,
        online: false,
        location: { lat: 36.76, lng: 3.06 },
        services: [
            { id: 's4', name: 'Standard Cut', duration: 25, price: 1200 },
            { id: 's5', name: 'Design Cut', duration: 40, price: 1800 },
        ],
        reviews: [
            { id: 'r3', userId: 'u4', userName: 'Djamel', rating: 5, text: 'Reda is an artist.', date: '2023-09-20' },
        ],
    },
    {
        id: 'b3',
        name: 'Sofiane Barber',
        photo: 'https://i.pravatar.cc/300?u=b3',
        rating: 4.8,
        reviewCount: 205,
        distance: 2.2,
        price: 3000,
        specialties: ['Home Visit', 'Luxury'],
        verified: true,
        online: true,
        location: { lat: 36.77, lng: 3.04 },
        services: [
            { id: 's6', name: 'VIP Home Service', duration: 60, price: 5000 },
            { id: 's7', name: 'In-Shop Cut', duration: 30, price: 2000 },
        ],
        reviews: [],
    },
    {
        id: 'b4',
        name: 'Mehdi Style',
        photo: 'https://i.pravatar.cc/300?u=b4',
        rating: 4.6,
        reviewCount: 45,
        distance: 3.0,
        price: 1500,
        specialties: ['Classic', 'Scissors'],
        verified: false,
        online: true,
        location: { lat: 36.74, lng: 3.03 },
        services: [
            { id: 's8', name: 'Classic Cut', duration: 30, price: 1500 },
        ],
        reviews: [],
    },
    {
        id: 'b5',
        name: 'Yassine Cuts',
        photo: 'https://i.pravatar.cc/300?u=b5',
        rating: 4.9,
        reviewCount: 12,
        distance: 0.5,
        price: 2000,
        specialties: ['Quick', 'Fade'],
        verified: true,
        online: false,
        location: { lat: 36.755, lng: 3.055 },
        services: [
            { id: 's9', name: 'Quick Fade', duration: 20, price: 2000 },
        ],
        reviews: [],
    },
];

export const MOCK_BOOKINGS: Booking[] = [
    {
        id: 'bk1',
        barberId: 'b1',
        userId: 'u1',
        serviceId: 's1',
        date: '2023-11-20',
        time: '14:00',
        locationType: 'shop',
        status: 'upcoming',
        totalPrice: 1500,
        barberName: 'Ahmed Benali',
        serviceName: 'Haircut',
    },
    {
        id: 'bk2',
        barberId: 'b3',
        userId: 'u1',
        serviceId: 's6',
        date: '2023-10-05',
        time: '10:00',
        locationType: 'home',
        status: 'completed',
        totalPrice: 5000,
        barberName: 'Sofiane Barber',
        serviceName: 'VIP Home Service',
    },
];

export const MOCK_CHAT_MESSAGES: ChatMessage[] = [
    { id: 'm1', text: 'Hi, are you available for a home visit tomorrow?', sender: 'user', timestamp: '2023-11-19T10:00:00Z' },
    { id: 'm2', text: 'Hey! Yes, I have a slot at 2 PM. Does that work for you?', sender: 'barber', timestamp: '2023-11-19T10:05:00Z' },
    { id: 'm3', text: 'Perfect, I\'ll book it now. Can you do a fade?', sender: 'user', timestamp: '2023-11-19T10:06:00Z' },
    { id: 'm4', text: 'Fades are my specialty. See you tomorrow.', sender: 'barber', timestamp: '2023-11-19T10:07:00Z' },
];

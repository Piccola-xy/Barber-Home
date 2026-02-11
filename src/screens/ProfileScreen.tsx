import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useStore } from '../lib/store';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    Calendar, Bookmark, Star, Bell, Lock, Settings, HelpCircle, LogOut, ChevronRight, User as UserIcon
} from 'lucide-react-native';

const MENU_ITEMS = [
    { icon: Calendar, label: 'My Bookings', badge: 2 },
    { icon: Bookmark, label: 'Favorites', badge: 0 },
    { icon: Bell, label: 'Notifications', badge: 5 },
    { icon: Lock, label: 'Privacy & Security' },
    { icon: Settings, label: 'Settings' },
    { icon: HelpCircle, label: 'Help & Support' },
];

export default function ProfileScreen() {
    const user = useStore(state => state.user);
    const logout = useStore(state => state.logout);
    const bookings = useStore(state => state.bookings);
    const favorites = useStore(state => state.favorites);

    return (
        <View className="flex-1 bg-background">
            {/* Header */}
            <View className="bg-primary h-56 pt-12 px-6 rounded-b-[32px]">
                <View className="flex-row justify-between items-center mb-6">
                    <Text className="text-white font-pl_bold text-2xl">Profile</Text>
                    <TouchableOpacity className="bg-white/10 p-2 rounded-full">
                        <Settings color="white" size={20} />
                    </TouchableOpacity>
                </View>

                <View className="flex-row items-center">
                    <View className="w-20 h-20 rounded-full bg-accent/20 border-2 border-accent items-center justify-center">
                        <Text className="text-accent font-pl_bold text-3xl">{user?.name?.charAt(0) || 'K'}</Text>
                    </View>
                    <View className="ml-4">
                        <Text className="text-white font-pl_bold text-2xl">{user?.name || 'Guest User'}</Text>
                        <Text className="text-white/60 mt-1">{user?.phone || '+213 00 00 00 00'}</Text>
                    </View>
                </View>
            </View>

            <ScrollView className="flex-1 -mt-8 px-6" showsVerticalScrollIndicator={false}>
                {/* Stats */}
                <View className="flex-row justify-between mb-8">
                    <View className="bg-white w-[30%] py-4 rounded-2xl items-center shadow-sm border border-gray-100">
                        <Text className="text-green-700 font-bold text-xl">{bookings.length}</Text>
                        <Text className="text-gray-400 text-xs mt-1">Bookings</Text>
                    </View>
                    <View className="bg-white w-[30%] py-4 rounded-2xl items-center shadow-sm border border-gray-100">
                        <Text className="text-green-700 font-bold text-xl">{favorites.length}</Text>
                        <Text className="text-gray-400 text-xs mt-1">Favorites</Text>
                    </View>
                    <View className="bg-white w-[30%] py-4 rounded-2xl items-center shadow-sm border border-gray-100">
                        <Text className="text-accent font-bold text-xl">4.9</Text>
                        <Text className="text-gray-400 text-xs mt-1">Rating</Text>
                    </View>
                </View>

                {/* Menu Group */}
                <View className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
                    {MENU_ITEMS.map((item, index) => (
                        <TouchableOpacity
                            key={item.label}
                            className={`flex-row items-center px-4 py-4 ${index !== MENU_ITEMS.length - 1 ? 'border-b border-gray-50' : ''}`}
                        >
                            <View className="bg-gray-100 p-2 rounded-lg">
                                <item.icon size={18} color="#1B3A2D" />
                            </View>
                            <Text className="ml-3 flex-1 font-medium text-primary">{item.label}</Text>
                            {item.badge ? (
                                <View className="bg-green-100 px-2 py-0.5 rounded-full mr-2">
                                    <Text className="text-green-700 text-[10px] font-bold">{item.badge}</Text>
                                </View>
                            ) : null}
                            <ChevronRight size={18} color="#E5E7EB" />
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Recent Bookings */}
                <View className="mb-8">
                    <Text className="font-pl_bold text-xl text-primary mb-4">Recent Bookings</Text>
                    {bookings.slice(0, 2).map((booking) => (
                        <View key={booking.id} className="bg-white p-4 rounded-xl mb-3 shadow-sm border border-gray-100 flex-row items-center">
                            <View className="bg-gray-100 p-2 rounded-lg">
                                <Calendar size={20} color="#1B3A2D" />
                            </View>
                            <View className="ml-3 flex-1">
                                <Text className="font-bold text-primary">{booking.serviceName}</Text>
                                <Text className="text-gray-400 text-xs">{booking.barberName} • {booking.date}</Text>
                            </View>
                            <View className={`px-3 py-1 rounded-full ${booking.status === 'upcoming' ? 'bg-green-100' : 'bg-gray-100'
                                }`}>
                                <Text className={`text-[10px] font-bold ${booking.status === 'upcoming' ? 'text-green-700' : 'text-gray-500'
                                    }`}>{booking.status}</Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Logout */}
                <TouchableOpacity
                    onPress={logout}
                    className="flex-row items-center justify-center gap-2 py-6 mb-12"
                >
                    <LogOut size={20} color="#EF4444" />
                    <Text className="text-red-500 font-bold text-lg">Log out</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
}

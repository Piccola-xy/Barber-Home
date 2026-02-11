import React, { useState } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { MOCK_BARBERS } from '../lib/data';
import { ArrowLeft, Heart, Star, MapPin, MessageCircle, Clock } from 'lucide-react-native';
import { useStore } from '../lib/store';
import { LinearGradient } from 'expo-linear-gradient';

export default function BarberProfileScreen() {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const { barberId } = route.params;
    const barber = MOCK_BARBERS.find(b => b.id === barberId);
    const toggleFavorite = useStore(state => state.toggleFavorite);
    const favorites = useStore(state => state.favorites);
    const isFavorite = favorites.includes(barberId);

    if (!barber) return null;

    const handleBook = (serviceId: string) => {
        navigation.navigate('Booking', { barberId: barber.id, serviceId });
    };

    const handleChat = () => {
        navigation.navigate('Chat', { barberId: barber.id });
    };

    return (
        <View className="flex-1 bg-background">
            <StatusBar barStyle="light-content" />

            {/* Hero Image */}
            <View className="h-72 w-full relative">
                <Image source={{ uri: barber.photo }} className="w-full h-full" resizeMode="cover" />
                <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.8)']}
                    className="absolute inset-0 z-10"
                />

                {/* Overlay Controls */}
                <View className="absolute top-12 left-6 right-6 flex-row justify-between z-20">
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        className="bg-white/20 p-2 rounded-full backdrop-blur-md"
                    >
                        <ArrowLeft color="white" size={24} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => toggleFavorite(barber.id)}
                        className="bg-white/20 p-2 rounded-full backdrop-blur-md"
                    >
                        <Heart color="white" fill={isFavorite ? "#EF4444" : "transparent"} size={24} />
                    </TouchableOpacity>
                </View>

                {/* Hero Content */}
                <View className="absolute bottom-6 left-6 right-6 z-20">
                    <View className="flex-row items-center">
                        <Text className="text-white font-pl_bold text-3xl mr-2">{barber.name}</Text>
                        {barber.verified && <View className="bg-blue-500 rounded-full w-5 h-5 items-center justify-center"><Text className="text-white text-xs font-bold">✓</Text></View>}
                    </View>
                    <View className="flex-row items-center mt-2">
                        <Star color="#C8965A" fill="#C8965A" size={16} />
                        <Text className="text-white ml-1 font-bold">{barber.rating}</Text>
                        <Text className="text-white/80 ml-1">({barber.reviewCount} reviews)</Text>
                        <View className="mx-2 w-1 h-1 bg-white/50 rounded-full" />
                        <MapPin color="#C8965A" size={14} />
                        <Text className="text-white/80 ml-1">{barber.distance} km away</Text>
                    </View>
                </View>
            </View>

            {/* Content */}
            <ScrollView className="flex-1 -mt-4 bg-background rounded-t-[24px]" showsVerticalScrollIndicator={false}>
                {/* Status Bar */}
                <View className="flex-row justify-between items-center px-6 py-6 border-b border-gray-100">
                    <View className="flex-row items-center">
                        <View className={`w-3 h-3 rounded-full mr-2 ${barber.online ? 'bg-green-500' : 'bg-gray-400'}`} />
                        <Text className={`font-medium ${barber.online ? 'text-green-700' : 'text-gray-500'}`}>
                            {barber.online ? 'Online Now' : 'Offline'}
                        </Text>
                    </View>
                    <TouchableOpacity
                        onPress={handleChat}
                        className="flex-row items-center bg-gray-100 px-4 py-2 rounded-full"
                    >
                        <MessageCircle size={18} color="#1B3A2D" />
                        <Text className="ml-2 font-medium text-primary">Message</Text>
                    </TouchableOpacity>
                </View>

                {/* About */}
                <View className="px-6 py-6 border-b border-gray-100">
                    <Text className="font-pl_bold text-xl text-primary mb-2">About</Text>
                    <Text className="text-gray-500 leading-6">{barber.about || "No description available."}</Text>
                </View>

                {/* Services */}
                <View className="px-6 py-6">
                    <Text className="font-pl_bold text-xl text-primary mb-4">Services</Text>
                    {barber.services.map((service) => (
                        <View key={service.id} className="bg-white p-4 rounded-xl mb-3 shadow-sm flex-row justify-between items-center border border-gray-100">
                            <View className="flex-1">
                                <Text className="font-bold text-lg text-primary">{service.name}</Text>
                                <View className="flex-row items-center mt-1">
                                    <Clock size={14} color="#9CA3AF" />
                                    <Text className="text-gray-500 text-sm ml-1">{service.duration} min</Text>
                                </View>
                            </View>
                            <View className="items-end">
                                <Text className="font-bold text-lg text-primary mb-2">{service.price} DA</Text>
                                <TouchableOpacity
                                    onPress={() => handleBook(service.id)}
                                    className="bg-accent px-4 py-1.5 rounded-lg"
                                >
                                    <Text className="text-white font-bold text-xs">Book</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Reviews */}
                <View className="px-6 pb-12">
                    <View className="flex-row justify-between items-center mb-4">
                        <Text className="font-pl_bold text-xl text-primary">Reviews</Text>
                        <Text className="text-gray-500">{barber.reviewCount} total</Text>
                    </View>

                    {barber.reviews.map((review) => (
                        <View key={review.id} className="bg-white p-4 rounded-xl mb-3 shadow-sm border border-gray-100">
                            <View className="flex-row justify-between mb-2">
                                <View className="flex-row items-center">
                                    <View className="w-8 h-8 rounded-full bg-primary/10 items-center justify-center mr-2">
                                        <Text className="font-bold text-primary">{review.userName.charAt(0)}</Text>
                                    </View>
                                    <Text className="font-bold text-primary">{review.userName}</Text>
                                </View>
                                <View className="flex-row">
                                    {[1, 2, 3, 4, 5].map((s) => (
                                        <Star
                                            key={s}
                                            size={12}
                                            color={s <= review.rating ? "#C8965A" : "#E5E7EB"}
                                            fill={s <= review.rating ? "#C8965A" : "#E5E7EB"}
                                        />
                                    ))}
                                </View>
                            </View>
                            <Text className="text-gray-600 text-sm leading-5">{review.text}</Text>
                            <Text className="text-gray-400 text-xs mt-2 text-right">{review.date}</Text>
                        </View>
                    ))}
                </View>
            </ScrollView>

        </View>
    );
}

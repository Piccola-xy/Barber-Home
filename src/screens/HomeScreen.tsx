import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, Image, FlatList } from 'react-native';
import { useStore } from '../lib/store';
import { MOCK_BARBERS } from '../lib/data';
import { Search, MapPin, SlidersHorizontal, Star, Bell } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Barber } from '../types';

const FILTERS = ['All', 'Nearby', 'Top Rated', 'Cheapest', 'Home Visit'];

export default function HomeScreen() {
    const user = useStore(state => state.user);
    const activeFilter = useStore(state => state.activeFilter);
    const setActiveFilter = useStore(state => state.setActiveFilter);
    const searchQuery = useStore(state => state.searchQuery);
    const setSearchQuery = useStore(state => state.setSearchQuery);
    const navigation = useNavigation<any>();

    // Derived state for filtering
    const filteredBarbers = MOCK_BARBERS.filter(barber => {
        // Basic search
        if (searchQuery && !barber.name.toLowerCase().includes(searchQuery.toLowerCase())) {
            return false;
        }
        // Filter logic
        if (activeFilter === 'Nearby') return barber.distance <= 1.5;
        if (activeFilter === 'Top Rated') return barber.rating >= 4.8;
        if (activeFilter === 'Cheapest') return barber.price <= 2000; // Adjusted threshold roughly based on data
        if (activeFilter === 'Home Visit') return barber.specialties.includes('Home Visit');
        return true;
    });

    const featuredBarbers = MOCK_BARBERS.slice(0, 3); // Take first 3 as featured

    const handleBarberPress = (barberId: string) => {
        navigation.navigate('BarberProfile', { barberId });
    };

    const renderFeaturedItem = ({ item }: { item: Barber }) => (
        <TouchableOpacity
            onPress={() => handleBarberPress(item.id)}
            className="mr-4 w-40 bg-white rounded-xl shadow-sm p-2"
        >
            <View className="relative">
                <Image source={{ uri: item.photo }} className="w-full h-32 rounded-lg" />
                {item.online && (
                    <View className="absolute top-2 left-2 bg-white/90 px-2 py-0.5 rounded-full flex-row items-center">
                        <View className="w-2 h-2 rounded-full bg-green-500 mr-1" />
                        <Text className="text-[10px] font-bold text-green-700">Online</Text>
                    </View>
                )}
            </View>
            <View className="mt-2">
                <Text className="font-bold text-primary truncate" numberOfLines={1}>{item.name}</Text>
                <View className="flex-row items-center mt-1">
                    <Star size={12} color="#C8965A" fill="#C8965A" />
                    <Text className="text-xs text-gray-500 ml-1">{item.rating} ({item.reviewCount})</Text>
                </View>
                <View className="flex-row justify-between items-center mt-2">
                    <Text className="text-xs text-gray-400">{item.distance} km</Text>
                    <Text className="font-bold text-green-700">{item.price} DA</Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    const renderListItem = (item: Barber) => (
        <TouchableOpacity
            key={item.id}
            onPress={() => handleBarberPress(item.id)}
            className="flex-row bg-white p-3 rounded-xl mb-3 shadow-sm items-center"
        >
            <Image source={{ uri: item.photo }} className="w-20 h-20 rounded-lg" />
            <View className="flex-1 ml-3">
                <View className="flex-row justify-between items-start">
                    <Text className="font-bold text-lg text-primary">{item.name}</Text>
                    {item.verified && <View className="bg-blue-100 px-1.5 py-0.5 rounded ml-1"><Text className="text-[10px] text-blue-600 font-bold">✓</Text></View>}
                </View>
                <View className="flex-row items-center mt-1">
                    <Star size={14} color="#C8965A" fill="#C8965A" />
                    <Text className="text-sm text-gray-500 ml-1">{item.rating} ({item.reviewCount})</Text>
                </View>
                <View className="flex-row flex-wrap gap-1 mt-2">
                    {item.specialties.slice(0, 2).map((s, i) => (
                        <View key={i} className="bg-gray-100 px-2 py-0.5 rounded-md">
                            <Text className="text-[10px] text-gray-600">{s}</Text>
                        </View>
                    ))}
                </View>
            </View>
            <View className="items-end justify-between h-full py-1">
                <Text className="font-bold text-lg text-primary">{item.price} DA</Text>
                <Text className="text-xs text-gray-400">{item.distance} km</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View className="flex-1 bg-background">
            {/* Header - Green Area */}
            <View className="bg-primary pt-12 pb-6 px-6 rounded-b-[32px] z-10">
                <View className="flex-row justify-between items-center mb-4">
                    <View>
                        <Text className="text-white/70 text-sm">Good morning,</Text>
                        <Text className="text-white font-pl_bold text-2xl">{user?.name || 'Guest'}</Text>
                    </View>
                    <TouchableOpacity className="relative bg-white/10 p-2 rounded-full">
                        <Bell color="white" size={24} />
                        <View className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border border-primary" />
                    </TouchableOpacity>
                </View>

                <View className="flex-row items-center mb-4">
                    <MapPin color="#C8965A" size={16} />
                    <Text className="text-white/80 ml-2 text-sm">Near you (Algiers)</Text>
                </View>

                {/* Search Bar */}
                <View className="flex-row bg-white rounded-xl items-center px-4 h-12">
                    <Search color="#9CA3AF" size={20} />
                    <TextInput
                        className="flex-1 ml-3 text-primary"
                        placeholder="Find a barber..."
                        placeholderTextColor="#9CA3AF"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    <TouchableOpacity>
                        <SlidersHorizontal color="#C8965A" size={20} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Main Content */}
            <ScrollView className="flex-1 -mt-4 pt-6" showsVerticalScrollIndicator={false}>
                {/* Filter Chips */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    className="px-6 mb-6"
                    contentContainerStyle={{ paddingRight: 24 }}
                >
                    {FILTERS.map((filter) => (
                        <TouchableOpacity
                            key={filter}
                            onPress={() => setActiveFilter(filter)}
                            className={`px-4 py-2 rounded-full mr-3 border ${activeFilter === filter
                                    ? 'bg-primary border-primary'
                                    : 'bg-transparent border-gray-300'
                                }`}
                        >
                            <Text className={`font-medium ${activeFilter === filter ? 'text-white' : 'text-gray-500'
                                }`}>
                                {filter}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Featured Section */}
                <View className="mb-6">
                    <View className="flex-row justify-between items-center px-6 mb-3">
                        <Text className="font-pl_bold text-xl text-primary">Featured Barbers</Text>
                        <TouchableOpacity><Text className="text-accent font-medium">See all</Text></TouchableOpacity>
                    </View>
                    <FlatList
                        horizontal
                        data={featuredBarbers}
                        renderItem={renderFeaturedItem}
                        keyExtractor={item => item.id}
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ paddingHorizontal: 24 }}
                    />
                </View>

                {/* All Barbers Section */}
                <View className="px-6 pb-24">
                    <Text className="font-pl_bold text-xl text-primary mb-3">All Barbers</Text>
                    {filteredBarbers.length > 0 ? (
                        filteredBarbers.map(renderListItem)
                    ) : (
                        <View className="items-center py-10 opacity-50">
                            <Search size={48} color="#1B3A2D" />
                            <Text className="text-gray-500 mt-4">No barbers found</Text>
                        </View>
                    )}
                </View>
            </ScrollView>
        </View>
    );
}

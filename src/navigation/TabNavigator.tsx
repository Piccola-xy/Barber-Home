import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Search, Calendar, MessageCircle, User } from 'lucide-react-native';
import { View, Text } from 'react-native';

// Import screens (to be created)
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
// Search and Bookings are placeholders for now as per spec "present in nav but currently navigate within same state or extended later"
// But for a TabNavigator they need actual components. I'll reuse HomeScreen or create placeholders.
// Spec says: "Search and Bookings tabs are present in the nav but currently navigate within the same state management"
// This implies they might just show filtered views of Home.
// For now, I'll create simple placeholder screens for them.

const SearchScreen = () => (
    <View className="flex-1 justify-center items-center bg-background">
        <Text className="font-pl text-xl text-primary">Search Screen</Text>
        <Text className="text-gray-500 mt-2">Coming soon</Text>
    </View>
);

const BookingsScreen = () => (
    <View className="flex-1 justify-center items-center bg-background">
        <Text className="font-pl text-xl text-primary">My Bookings</Text>
        <Text className="text-gray-500 mt-2">Coming soon</Text>
    </View>
);

// Chat list screen (not the individual ChatScreen)
const ChatListScreen = () => (
    <View className="flex-1 justify-center items-center bg-background">
        <Text className="font-pl text-xl text-primary">Messages</Text>
        <Text className="text-gray-500 mt-2">Coming soon</Text>
    </View>
);

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: '#FFFFFF',
                    borderTopColor: '#E5E5E5',
                    height: 60,
                    paddingBottom: 8,
                    paddingTop: 8,
                },
                tabBarActiveTintColor: '#1B3A2D', // Primary Green
                tabBarInactiveTintColor: '#9CA3AF', // Gray
                tabBarLabelStyle: {
                    fontFamily: 'Inter', // We need to load fonts, assuming default system font for now if Inter not loaded
                    fontSize: 12,
                },
            }}
        >
            <Tab.Screen
                name="HomeTab"
                component={HomeScreen}
                options={{
                    tabBarLabel: 'Home',
                    tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
                }}
            />
            <Tab.Screen
                name="SearchTab"
                component={SearchScreen}
                options={{
                    tabBarLabel: 'Search',
                    tabBarIcon: ({ color, size }) => <Search color={color} size={size} />,
                }}
            />
            <Tab.Screen
                name="BookingsTab"
                component={BookingsScreen}
                options={{
                    tabBarLabel: 'Bookings',
                    tabBarIcon: ({ color, size }) => <Calendar color={color} size={size} />,
                }}
            />
            <Tab.Screen
                name="ChatTab"
                component={ChatListScreen}
                options={{
                    tabBarLabel: 'Chat',
                    tabBarIcon: ({ color, size }) => <MessageCircle color={color} size={size} />,
                }}
            />
            <Tab.Screen
                name="ProfileTab"
                component={ProfileScreen}
                options={{
                    tabBarLabel: 'Profile',
                    tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
                }}
            />
        </Tab.Navigator>
    );
}

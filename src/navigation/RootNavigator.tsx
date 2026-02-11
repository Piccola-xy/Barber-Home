import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { View, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useStore } from '../lib/store';

// Importing screens (will be created next, temporarily using placeholders if needed, but better to create them now or use simple inline components for testing)
// For the plan, I will create the files next, so I will import them now knowing they will exist.
import OnboardingScreen from '../screens/OnboardingScreen';
import AuthScreen from '../screens/AuthScreen';
import TabNavigator from './TabNavigator';
import BarberProfileScreen from '../screens/BarberProfileScreen';
import BookingScreen from '../screens/BookingScreen';
import ChatScreen from '../screens/ChatScreen';

export type RootStackParamList = {
    Onboarding: undefined;
    Auth: undefined;
    Main: undefined;
    BarberProfile: { barberId: string };
    Booking: { barberId: string; serviceId?: string };
    Chat: { barberId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
    const { user, hasCompletedOnboarding } = useStore();

    return (
        <NavigationContainer>
            <View style={{ flex: 1, backgroundColor: 'blue', justifyContent: 'center', alignItems: 'center' }}>
                <Text>Navigation Container Working</Text>
            </View>
        </NavigationContainer>
    );
}

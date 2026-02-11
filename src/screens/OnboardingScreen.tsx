import React, { useState } from 'react';
import { View, Text, ImageBackground, TouchableOpacity, Dimensions } from 'react-native';
import { useStore } from '../lib/store';
import { MapPin, CalendarCheck, Scissors } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const SLIDES = [
    {
        id: 1,
        icon: MapPin,
        title: 'Find barbers near you',
        text: 'Discover the best local barbers for home visits or shop appointments.',
    },
    {
        id: 2,
        icon: CalendarCheck,
        title: 'Book in seconds',
        text: 'Seamless booking flow designed to get you a fresh cut in no time.',
    },
    {
        id: 3,
        icon: Scissors,
        title: 'Fresh cut at home',
        text: 'Premium barber services delivered directly to your doorstep.',
    },
];

export default function OnboardingScreen() {
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
    const completeOnboarding = useStore((state) => state.completeOnboarding);

    const handleNext = () => {
        if (currentSlideIndex < SLIDES.length - 1) {
            setCurrentSlideIndex(currentSlideIndex + 1);
        } else {
            completeOnboarding();
        }
    };

    const handleSkip = () => {
        completeOnboarding();
    };

    const CurrentIcon = SLIDES[currentSlideIndex].icon;

    return (
        <View style={{ flex: 1, backgroundColor: 'blue' }}>
            <Text>Onboarding Screen</Text>
        </View>
    );
}

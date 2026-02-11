import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { MOCK_BARBERS } from '../lib/data';
import { ArrowLeft, Calendar, Clock, MapPin, House, Store, CheckCircle } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useStore } from '../lib/store';

const STEPS = {
    TIME: 0,
    LOCATION: 1,
    SUMMARY: 2,
};

const TIMES = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

export default function BookingScreen() {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const { barberId, serviceId } = route.params;
    const barber = MOCK_BARBERS.find(b => b.id === barberId);
    const service = barber?.services.find(s => s.id === serviceId);

    const addBooking = useStore(state => state.addBooking);
    const user = useStore(state => state.user);

    const [step, setStep] = useState(STEPS.TIME);
    const [selectedDate, setSelectedDate] = useState('2023-11-20');
    const [selectedTime, setSelectedTime] = useState('');
    const [locationType, setLocationType] = useState<'home' | 'shop'>('shop');
    const [isConfirmed, setIsConfirmed] = useState(false);

    if (!barber || !service) return null;

    const handleNext = () => {
        if (step === STEPS.TIME && !selectedTime) return;
        if (step < STEPS.SUMMARY) {
            setStep(step + 1);
        } else {
            confirmBooking();
        }
    };

    const confirmBooking = () => {
        const newBooking = {
            id: `bk${Math.random().toString(36).substr(2, 9)}`,
            barberId: barber.id,
            userId: user?.id || 'guest',
            serviceId: service.id,
            date: selectedDate,
            time: selectedTime,
            locationType,
            status: 'upcoming' as const,
            totalPrice: service.price,
            barberName: barber.name,
            barberPhoto: barber.photo,
            serviceName: service.name,
        };
        addBooking(newBooking);
        setIsConfirmed(true);
        setTimeout(() => {
            navigation.navigate('Main');
        }, 2000);
    };

    if (isConfirmed) {
        return (
            <View className="flex-1 bg-white justify-center items-center px-10">
                <CheckCircle size={80} color="#1B3A2D" fill="#C8965A" />
                <Text className="font-pl_bold text-2xl text-primary mt-6 text-center">Booking Confirmed!</Text>
                <Text className="text-gray-500 text-center mt-2">Your appointment with {barber.name} has been scheduled.</Text>
            </View>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="flex-row items-center px-6 py-4">
                <TouchableOpacity onPress={() => step > 0 ? setStep(step - 1) : navigation.goBack()} className="p-2 -ml-2">
                    <ArrowLeft color="#1B3A2D" size={24} />
                </TouchableOpacity>
                <View className="ml-2">
                    <Text className="font-pl_bold text-xl text-primary">Book Appointment</Text>
                    <Text className="text-gray-500 text-xs">{service.name} with {barber.name}</Text>
                </View>
            </View>

            {/* Progress Bar */}
            <View className="flex-row gap-2 px-6 mt-2">
                {[0, 1, 2].map((i) => (
                    <View
                        key={i}
                        className={`flex-1 h-1.5 rounded-full ${i <= step ? 'bg-primary' : 'bg-gray-200'}`}
                    />
                ))}
            </View>

            <ScrollView className="flex-1 px-6 mt-8">
                {step === STEPS.TIME && (
                    <View className="gap-8">
                        <View>
                            <View className="flex-row items-center gap-2 mb-4">
                                <Calendar size={20} color="#C8965A" />
                                <Text className="font-pl_bold text-xl text-primary">Pick a date</Text>
                            </View>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row gap-3">
                                {['Mon 20', 'Tue 21', 'Wed 22', 'Thu 23', 'Fri 24'].map((d, i) => (
                                    <TouchableOpacity
                                        key={i}
                                        onPress={() => setSelectedDate(`2023-11-${20 + i}`)}
                                        className={`px-6 py-4 rounded-xl items-center border ${selectedDate === `2023-11-${20 + i}` ? 'bg-primary border-primary' : 'bg-white border-gray-100'
                                            }`}
                                    >
                                        <Text className={selectedDate === `2023-11-${20 + i}` ? 'text-white' : 'text-primary'}>{d.split(' ')[0]}</Text>
                                        <Text className={`font-bold text-lg ${selectedDate === `2023-11-${20 + i}` ? 'text-white' : 'text-primary'}`}>{d.split(' ')[1]}</Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>

                        <View>
                            <View className="flex-row items-center gap-2 mb-4">
                                <Clock size={20} color="#C8965A" />
                                <Text className="font-pl_bold text-xl text-primary">Pick a time</Text>
                            </View>
                            <View className="flex-row flex-wrap gap-3">
                                {TIMES.map((t) => (
                                    <TouchableOpacity
                                        key={t}
                                        onPress={() => setSelectedTime(t)}
                                        className={`w-[30%] py-4 rounded-xl items-center border ${selectedTime === t ? 'bg-primary border-primary' : 'bg-white border-gray-100'
                                            }`}
                                    >
                                        <Text className={`font-bold ${selectedTime === t ? 'text-white' : 'text-primary'}`}>{t}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    </View>
                )}

                {step === STEPS.LOCATION && (
                    <View className="gap-6">
                        <View className="flex-row items-center gap-2 mb-2">
                            <MapPin size={20} color="#C8965A" />
                            <Text className="font-pl_bold text-xl text-primary">Choose location</Text>
                        </View>

                        <TouchableOpacity
                            onPress={() => setLocationType('home')}
                            className={`p-6 rounded-2xl border-2 flex-row items-center gap-6 ${locationType === 'home' ? 'bg-primary border-primary' : 'bg-white border-gray-100'
                                }`}
                        >
                            <View className={`p-4 rounded-full ${locationType === 'home' ? 'bg-white/20' : 'bg-gray-100'}`}>
                                <House size={32} color={locationType === 'home' ? 'white' : '#1B3A2D'} />
                            </View>
                            <View className="flex-1">
                                <Text className={`font-bold text-lg ${locationType === 'home' ? 'text-white' : 'text-primary'}`}>Home Visit</Text>
                                <Text className={locationType === 'home' ? 'text-white/70' : 'text-gray-500'}>The barber comes to your place</Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => setLocationType('shop')}
                            className={`p-6 rounded-2xl border-2 flex-row items-center gap-6 ${locationType === 'shop' ? 'bg-primary border-primary' : 'bg-white border-gray-100'
                                }`}
                        >
                            <View className={`p-4 rounded-full ${locationType === 'shop' ? 'bg-white/20' : 'bg-gray-100'}`}>
                                <Store size={32} color={locationType === 'shop' ? 'white' : '#1B3A2D'} />
                            </View>
                            <View className="flex-1">
                                <Text className={`font-bold text-lg ${locationType === 'shop' ? 'text-white' : 'text-primary'}`}>At the Shop</Text>
                                <Text className={locationType === 'shop' ? 'text-white/70' : 'text-gray-500'}>Visit the barber's location</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                )}

                {step === STEPS.SUMMARY && (
                    <View>
                        <Text className="font-pl_bold text-xl text-primary mb-6">Booking Summary</Text>
                        <View className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <View className="flex-row items-center mb-6">
                                <Image source={{ uri: barber.photo }} className="w-16 h-16 rounded-xl" />
                                <View className="ml-4">
                                    <Text className="font-bold text-lg text-primary">{barber.name}</Text>
                                    <Text className="text-accent font-medium">{service.name}</Text>
                                </View>
                            </View>

                            <View className="border-t border-gray-100 pt-6 gap-4">
                                <View className="flex-row justify-between items-center">
                                    <View className="flex-row items-center gap-2">
                                        <Calendar size={16} color="#9CA3AF" />
                                        <Text className="text-gray-500">Date</Text>
                                    </View>
                                    <Text className="font-bold text-primary">{selectedDate}</Text>
                                </View>
                                <View className="flex-row justify-between items-center">
                                    <View className="flex-row items-center gap-2">
                                        <Clock size={16} color="#9CA3AF" />
                                        <Text className="text-gray-500">Time</Text>
                                    </View>
                                    <Text className="font-bold text-primary">{selectedTime}</Text>
                                </View>
                                <View className="flex-row justify-between items-center">
                                    <View className="flex-row items-center gap-2">
                                        <MapPin size={16} color="#9CA3AF" />
                                        <Text className="text-gray-500">Location</Text>
                                    </View>
                                    <Text className="font-bold text-primary capitalize">{locationType}</Text>
                                </View>
                                <View className="flex-row justify-between items-center">
                                    <View className="flex-row items-center gap-2">
                                        <Clock size={16} color="#9CA3AF" />
                                        <Text className="text-gray-500">Duration</Text>
                                    </View>
                                    <Text className="font-bold text-primary">{service.duration} min</Text>
                                </View>
                            </View>

                            <View className="border-t border-gray-100 mt-6 pt-6 flex-row justify-between items-center">
                                <Text className="text-lg font-bold text-gray-400">Total Price</Text>
                                <Text className="text-2xl font-bold text-green-700">{service.price} DA</Text>
                            </View>
                        </View>
                    </View>
                )}
            </ScrollView>

            {/* Button */}
            <View className="px-6 py-6 bg-white border-t border-gray-100">
                <TouchableOpacity
                    onPress={handleNext}
                    disabled={step === STEPS.TIME && !selectedTime}
                    className={`w-full py-4 rounded-xl items-center ${step === STEPS.TIME && !selectedTime ? 'bg-gray-300' : 'bg-accent'
                        } shadow-lg shadow-accent/30`}
                >
                    <Text className="text-white font-bold text-lg">
                        {step === STEPS.SUMMARY ? 'Confirm Booking' : 'Continue'}
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

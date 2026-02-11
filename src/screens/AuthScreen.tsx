import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useStore } from '../lib/store';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Globe, Scissors } from 'lucide-react-native';

const STEPS = {
    PHONE: 0,
    OTP: 1,
    NAME: 2,
};

export default function AuthScreen() {
    const login = useStore((state) => state.login);
    const [step, setStep] = useState(STEPS.PHONE);
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState(['', '', '', '']);
    const [name, setName] = useState('');

    const handlePhoneSubmit = () => {
        if (phone.length < 9) { // Simple validation
            Alert.alert("Invalid Phone", "Please enter a valid phone number.");
            return;
        }
        setStep(STEPS.OTP);
    };

    const handleOtpSubmit = () => {
        // Mock OTP verification
        const code = otp.join('');
        if (code.length === 4) {
            setStep(STEPS.NAME);
        }
    };

    const handleNameSubmit = () => {
        // If name is empty, we still proceed (skip logic handled in store/component interaction)
        // Store mock login requires phone, name is used for profile update.
        // For this mock, we just call login which sets the user.
        // If we had a real backend, we'd update the profile here.
        login(phone);
    };

    const handleBack = () => {
        if (step > STEPS.PHONE) {
            setStep(step - 1);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="flex-1 px-6">
                {/* Header */}
                <View className="w-full flex-row justify-between items-center py-4">
                    {step > STEPS.PHONE ? (
                        <TouchableOpacity onPress={handleBack} className="p-2">
                            <ArrowLeft color="#1B3A2D" size={24} />
                        </TouchableOpacity>
                    ) : <View className="w-10" />}

                    <View className="flex-row items-center gap-1 bg-gray-100 px-3 py-1 rounded-full">
                        <Globe size={16} color="#666" />
                        <Text className="text-gray-600 text-xs font-medium">English</Text>
                    </View>
                </View>

                {/* Logo */}
                <View className="items-center mt-4 mb-12">
                    <View className="bg-primary p-4 rounded-2xl mb-3 shadow-lg shadow-primary/20">
                        <Scissors color="white" size={32} />
                    </View>
                    <Text className="font-pl_bold text-2xl text-primary">HomeCut</Text>
                </View>

                {/* Steps */}
                <View className="flex-1">
                    {step === STEPS.PHONE && (
                        <View className="gap-6">
                            <View>
                                <Text className="font-pl_bold text-3xl text-primary mb-2">What's your number?</Text>
                                <Text className="text-gray-500">We'll send you a verification code</Text>
                            </View>

                            <View className="flex-row gap-4">
                                <View className="bg-white border border-gray-200 rounded-xl px-4 py-4 justify-center">
                                    <Text className="text-primary font-bold text-lg">+213</Text>
                                </View>
                                <TextInput
                                    className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-4 text-lg text-primary font-medium"
                                    placeholder="6 00 00 00 00"
                                    keyboardType="phone-pad"
                                    value={phone}
                                    onChangeText={setPhone}
                                    autoFocus
                                />
                            </View>

                            <TouchableOpacity
                                onPress={handlePhoneSubmit}
                                disabled={phone.length < 6}
                                className={`w-full py-4 rounded-xl items-center mt-4 ${phone.length < 6 ? 'bg-gray-300' : 'bg-primary shadow-lg shadow-primary/30'}`}
                            >
                                <Text className="text-white font-bold text-lg">Send Code</Text>
                            </TouchableOpacity>
                        </View>
                    )}

                    {step === STEPS.OTP && (
                        <View className="gap-6">
                            <View>
                                <Text className="font-pl_bold text-3xl text-primary mb-2">Enter the code</Text>
                                <Text className="text-gray-500">Sent to +213 {phone}</Text>
                            </View>

                            <View className="flex-row justify-between gap-4 px-4">
                                {/* Simple OTP inputs placeholder */}
                                {[0, 1, 2, 3].map((i) => (
                                    <TextInput
                                        key={i}
                                        className="w-14 h-14 bg-white border border-gray-200 rounded-xl text-center text-2xl font-bold text-primary"
                                        maxLength={1}
                                        keyboardType="number-pad"
                                        value={otp[i]}
                                        onChangeText={(t) => {
                                            const newOtp = [...otp];
                                            newOtp[i] = t;
                                            setOtp(newOtp);
                                            if (t && i < 3) {
                                                // Focus next logic would go here with refs, kept simple for now
                                            }
                                        }}
                                    />
                                ))}
                            </View>

                            <TouchableOpacity>
                                <Text className="text-accent text-center font-medium">Resend code</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={handleOtpSubmit}
                                disabled={otp.join('').length < 4}
                                className={`w-full py-4 rounded-xl items-center mt-4 ${otp.join('').length < 4 ? 'bg-gray-300' : 'bg-primary shadow-lg shadow-primary/30'}`}
                            >
                                <Text className="text-white font-bold text-lg">Verify</Text>
                            </TouchableOpacity>
                        </View>
                    )}

                    {step === STEPS.NAME && (
                        <View className="gap-6">
                            <View>
                                <Text className="font-pl_bold text-3xl text-primary mb-2">What should we call you?</Text>
                                <Text className="text-gray-500">A nickname works too.</Text>
                            </View>

                            <TextInput
                                className="bg-white border border-gray-200 rounded-xl px-4 py-4 text-lg text-primary font-medium"
                                placeholder="e.g. Karim"
                                value={name}
                                onChangeText={setName}
                                autoFocus
                            />

                            <TouchableOpacity
                                onPress={handleNameSubmit}
                                className="w-full bg-primary py-4 rounded-xl items-center mt-4 shadow-lg shadow-primary/30"
                            >
                                <Text className="text-white font-bold text-lg">{name ? 'Continue' : 'Skip for now'}</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>
            </View>
        </SafeAreaView>
    );
}

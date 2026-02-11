import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { MOCK_BARBERS, MOCK_CHAT_MESSAGES } from '../lib/data';
import { ArrowLeft, MessageCircle, Send, Plus, MoreVertical, Image as ImageIcon } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChatMessage } from '../types';

export default function ChatScreen() {
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const { barberId } = route.params;
    const barber = MOCK_BARBERS.find(b => b.id === barberId);

    const [messages, setMessages] = useState<ChatMessage[]>(MOCK_CHAT_MESSAGES);
    const [inputText, setInputText] = useState('');
    const scrollViewRef = useRef<ScrollView>(null);

    if (!barber) return null;

    const handleSend = () => {
        if (!inputText.trim()) return;

        const newMessage: ChatMessage = {
            id: `m${messages.length + 1}`,
            text: inputText,
            sender: 'user',
            timestamp: new Date().toISOString(),
        };

        setMessages([...messages, newMessage]);
        setInputText('');

        // Simulated Barber Reply
        setTimeout(() => {
            const reply: ChatMessage = {
                id: `m${messages.length + 2}`,
                text: "Got it! I'll be ready for you.",
                sender: 'barber',
                timestamp: new Date().toISOString(),
            };
            setMessages(prev => [...prev, reply]);
        }, 1500);
    };

    useEffect(() => {
        setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 100);
    }, [messages]);

    return (
        <SafeAreaView className="flex-1 bg-background">
            {/* Header */}
            <View className="flex-row items-center px-4 py-3 bg-white border-b border-gray-100">
                <TouchableOpacity onPress={() => navigation.goBack()} className="p-2 -ml-2">
                    <ArrowLeft color="#1B3A2D" size={24} />
                </TouchableOpacity>
                <Image source={{ uri: barber.photo }} className="w-10 h-10 rounded-full ml-1" />
                <View className="ml-3 flex-1">
                    <Text className="font-bold text-primary">{barber.name}</Text>
                    <View className="flex-row items-center">
                        <View className={`w-2 h-2 rounded-full mr-1.5 ${barber.online ? 'bg-green-500' : 'bg-gray-400'}`} />
                        <Text className="text-gray-500 text-[10px]">{barber.online ? 'Online' : 'Last seen recently'}</Text>
                    </View>
                </View>
                <TouchableOpacity className="p-2">
                    <MoreVertical size={20} color="#9CA3AF" />
                </TouchableOpacity>
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="flex-1"
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
            >
                <ScrollView
                    ref={scrollViewRef}
                    className="flex-1 px-4 py-4"
                    contentContainerStyle={{ paddingBottom: 20 }}
                    onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
                >
                    {messages.map((msg) => (
                        <View
                            key={msg.id}
                            className={`max-w-[80%] mb-4 px-4 py-3 rounded-2xl ${msg.sender === 'user'
                                    ? 'bg-primary self-end rounded-br-none shadow-sm'
                                    : 'bg-white self-start rounded-bl-none shadow-sm border border-gray-100'
                                }`}
                        >
                            <Text className={msg.sender === 'user' ? 'text-white' : 'text-primary'}>
                                {msg.text}
                            </Text>
                            <Text className={`text-[10px] mt-1 self-end ${msg.sender === 'user' ? 'text-white/50' : 'text-gray-400'}`}>
                                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </Text>
                        </View>
                    ))}
                </ScrollView>

                {/* Input Bar */}
                <View className="bg-white px-4 py-4 border-t border-gray-100 flex-row items-center gap-3">
                    <TouchableOpacity className="p-2 bg-gray-50 rounded-full">
                        <ImageIcon size={20} color="#9CA3AF" />
                    </TouchableOpacity>
                    <View className="flex-1 bg-gray-50 rounded-2xl px-4 py-2 flex-row items-center border border-gray-100">
                        <TextInput
                            className="flex-1 text-primary py-1"
                            placeholder="Type a message..."
                            value={inputText}
                            onChangeText={setInputText}
                            multiline
                        />
                    </View>
                    <TouchableOpacity
                        onPress={handleSend}
                        disabled={!inputText.trim()}
                        className={`p-3 rounded-full ${inputText.trim() ? 'bg-primary' : 'bg-gray-200'}`}
                    >
                        <Send size={20} color="white" />
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

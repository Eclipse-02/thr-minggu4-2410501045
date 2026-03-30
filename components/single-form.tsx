import React from 'react';
import { GestureResponderEvent, Text, TextInput, TouchableOpacity, View } from 'react-native';

import Feather from '@expo/vector-icons/Feather';

type Props = {
    title: string,
    value: string,
    onChangeText: (text: string) => void,
    placeholder?: string,
    onPress: (event: GestureResponderEvent) => void,
    theme: "blue" | "purple",
};

const themeStyles = {
    blue: {
        bg: "bg-blue-600 dark:bg-blue-500",
        "border-focus": "focus:border-blue-500",
    },
    purple: {
        bg: "bg-purple-600 dark:bg-purple-500",
        "border-focus": "focus:border-purple-500",
    },
};

export default function SingleForm({ title, value, onChangeText, placeholder, onPress, theme }: Props) {
    const styles = themeStyles[theme];

    return (
        <View className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 mb-4">
            <Text className="text-md text-gray-700 dark:text-gray-300 font-semibold mb-2">{title}</Text>
            <View className="flex-row gap-2">
                <TextInput
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    className={`flex-1 px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg ${styles['border-focus']} bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 placeholder:dark:text-gray-500`} />
                <TouchableOpacity
                    onPress={onPress}
                    className={`${styles.bg} px-4 py-2.5 rounded-lg flex-row items-center gap-2`}>
                    <Feather name="plus" size={24} color="white" />
                    <Text className="text-white font-semibold">Tambah</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}
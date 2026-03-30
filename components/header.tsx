import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import useTheme from "@/hooks/useTheme";

export default function Header() {
    const { theme, toggleTheme } = useTheme();

    return (
        <View className="bg-emerald-500 text-white p-4 shadow-md">
            <View className="flex-row items-center justify-between">
                <View>
                    <Text className="text-2xl font-semibold text-emerald-50">MyMudik</Text>
                    <Text className="text-md text-emerald-50">Rencanakan Perjalanan Mudikmu!</Text>
                </View>
                <TouchableOpacity
                    onPress={toggleTheme}
                    className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-colors">
                    {theme === "dark" 
                    ? <MaterialIcons name="dark-mode" size={24} color="white" />
                    : <MaterialIcons name="sunny" size={24} color="white" /> }
                </TouchableOpacity>
            </View>
        </View>
    )
}
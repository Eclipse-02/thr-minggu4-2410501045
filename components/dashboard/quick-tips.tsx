import React from 'react'
import { View, Text } from 'react-native'

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import useTheme from '@/hooks/useTheme';

export default function QuickTips() {
    const { theme } = useTheme();

    return (
        <View className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-4 border border-amber-200 dark:border-amber-800/50 shadow-md">
            <View className="flex-row items-start gap-3">
                <MaterialIcons name="check-circle-outline" size={24} color={theme === "dark" ? "#fbbf24" : "#d97706"} />
                <View className="w-4/5">
                    <Text className="font-semibold text-amber-900 dark:text-amber-200 mb-1">Tips Mudik Aman</Text>
                    <Text className="text-sm text-amber-800 dark:text-amber-300">
                        Jangan lupa cek kondisi kendaraan, istirahat cukup,
                        dan siapkan cemilan untuk perjalanan!
                    </Text>
                </View>
            </View>
        </View>
    )
}
import React from 'react'
import { View, Text } from 'react-native'

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import useTheme from '@/hooks/useTheme';

type Props = {
    checked: number,
    checkedTotal: number,
    visited: number,
    visitedTotal: number,
    totalAmount: number,
};

export default function SummaryCard({ checked, checkedTotal, visited, visitedTotal, totalAmount }: Props) {
    const { theme } = useTheme();

    return (
        <View className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 mb-4">
            <Text className="text-xl dark:text-white font-semibold mb-4">Ringkasan Perjalanan</Text>
            <View className="flex-row flex-wrap justify-between gap-3">
                <View className="bg-blue-100 dark:bg-blue-800/30 rounded-lg p-4 border border-blue-200/50 dark:border-blue-700/50 w-[48%]">
                    <View className="flex flex-row items-center gap-2 mb-2">
                        <MaterialIcons name="all-inbox" size={24} color={theme === "dark" ? "#2563eb" : "#60a5fa"} />
                        <Text className="text-md text-blue-900 dark:text-blue-200">Barang</Text>
                    </View>
                    <Text className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                        {checked}/{checkedTotal}
                    </Text>
                    <Text className="text-md text-blue-700 dark:text-blue-300 font-semibold mt-1">
                        Sudah Siap
                    </Text>
                </View>

                <View className="bg-purple-100 dark:bg-purple-800/30 rounded-lg p-4 border border-purple-200/50 dark:border-purple-700/50 w-[48%]">
                    <View className="flex flex-row items-center gap-2 mb-2">
                        <MaterialIcons name="pin-drop" size={24} color={theme === "dark" ? "#c084fc" : "#9333ea"} />
                        <Text className="text-md text-purple-900 dark:text-purple-200">Destinasi</Text>
                    </View>
                    <Text className="text-2xl font-bold text-purple-900 dark:text-purple-100">
                        {visited}/{visitedTotal}
                    </Text>
                    <Text className="text-md text-purple-700 dark:text-purple-300 font-semibold mt-1">
                        Dikunjungi
                    </Text>
                </View>

                <View className="bg-emerald-100 dark:bg-emerald-900/30 rounded-lg p-4 border border-emerald-200 dark:border-emerald-700/50 w-full">
                    <View className="flex flex-row items-center gap-2 mb-2">
                        <MaterialIcons name="auto-graph" size={24} color="#34d399" />
                        <Text className="text-sm text-emerald-900 dark:text-emerald-200">Total Pengeluaran</Text>
                    </View>
                    <Text className="text-2xl font-bold text-emerald-900 dark:text-emerald-100">
                        Rp. {totalAmount.toLocaleString("id-ID")}
                    </Text>
                </View>
            </View>
        </View>
    )
}
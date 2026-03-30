import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native'

import Feather from '@expo/vector-icons/Feather';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { format, parseISO } from 'date-fns';

import useExpenseActions from '@/hooks/useExpenseActions';
import { ExpenseItem } from '@/types/expenses';

type Props = { item: ExpenseItem };

const categoryColors: Record<string, string> = {
    Bensin: "bg-orange-100 border-orange-200",
    Tol: "bg-blue-100 border-blue-200",
    "Oleh-oleh": "bg-pink-100 border-pink-200",
    Lainnya: "bg-gray-100 border-gray-200",
};

const categoryIcons = {
    Bensin: "fuel",
    Tol: "car",
    "Oleh-oleh": "gift-outline",
    Lainnya: "dots-horizontal",
} as const;

const categoryIconColors = {
    Bensin: "#ea580c",
    Tol: "#2563eb",
    "Oleh-oleh": "#db2777",
    Lainnya: "#4b5563",
};

export default function ExpenseDataItem({ item }: Props) {
    const { removeItem } = useExpenseActions();
    const categoryColor = categoryColors[item.category];
    const icon = categoryIcons[item.category];
    const iconColor = categoryIconColors[item.category];

    return (
        <View key={item.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 flex-row items-center gap-3">
            <View className={`items-center justify-center w-10 h-10 border rounded-lg ${categoryColor}`}>
                <MaterialCommunityIcons name={icon} size={24} color={iconColor} />
            </View>

            <View className="flex-1 flex-row justify-between items-center">
                <View className="flex-column gap-1">
                    <View className="flex-row gap-2">
                        <Text className="text-xs font-medium text-gray-500 dark:text-gray-400">{item.category}</Text>
                        <Text className="text-xs text-gray-400 dark:text-gray-600">•</Text>
                        <Text className="text-xs text-gray-400 dark:text-gray-500">{format(parseISO(item.createdAt), "MMM d, yyyy h:mm a")}</Text>
                    </View>
                    <Text className="text-gray-900 dark:text-white font-medium">{item.description}</Text>
                    <Text className="text-emerald-600 dark:text-emerald-400 font-bold mt-0.5">Rp. {item.amount.toLocaleString("id-ID")}</Text>
                </View>
                <TouchableOpacity onPress={() => removeItem(item.id)} className="p-2 rounded-lg text-red-500">
                    <Feather name="trash-2" size={24} color="#ef4444" />
                </TouchableOpacity>
            </View>
        </View>
    )
}
import { View, Text } from 'react-native'
import React from 'react'

import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { ExpenseCategory } from '@/types/expenses';

type Props = { categorySummaryList: Record<ExpenseCategory, number> };

export default function CategorySummary({ categorySummaryList }: Props) {
    return (
        <View className="flex-1 flex-column bg-white dark:bg-gray-800 rounded-xl shadow-md p-4">
            <Text className="font-semibold text-gray-900 dark:text-white mb-3">Ringkasan per Kategori</Text>
            <View className="flex-1">
                {categorySummaryList.Bensin > 0 &&
                    <View className="flex-1 flex-row items-center justify-between gap-2 mb-2">
                        <View className="flex-row items-center ps-2 gap-2">
                            <View className="w-8 h-8 rounded-lg flex items-center justify-center border bg-orange-100 border-orange-200">
                                <MaterialCommunityIcons name="fuel" size={18} color="#ea580c" />
                            </View>
                            <Text className="text-gray-700 dark:text-gray-300">Bensin</Text>
                        </View>
                        <Text className="font-semibold text-gray-900 dark:text-white">Rp. {categorySummaryList.Bensin.toLocaleString("id-ID")}</Text>
                    </View>
                }

                {categorySummaryList.Tol > 0 &&
                    <View className="flex-1 flex-row items-center justify-between gap-2 mb-2">
                        <View className="flex-row items-center ps-2 gap-2">
                            <View className="w-8 h-8 rounded-lg flex items-center justify-center border bg-blue-100 border-blue-200">
                                <MaterialCommunityIcons name="car" size={18} color="#2563eb" />
                            </View>
                            <Text className="text-gray-700 dark:text-gray-300">Tol</Text>
                        </View>
                        <Text className="font-semibold text-gray-900 dark:text-white">Rp. {categorySummaryList.Tol.toLocaleString("id-ID")}</Text>
                    </View>
                }

                {categorySummaryList['Oleh-oleh'] > 0 &&
                    <View className="flex-1 flex-row items-center justify-between gap-2 mb-2">
                        <View className="flex-row items-center ps-2 gap-2">
                            <View className="w-8 h-8 rounded-lg flex items-center justify-center border bg-pink-100 border-pink-200">
                                <MaterialCommunityIcons name="gift-outline" size={18} color="#db2777" />
                            </View>
                            <Text className="text-gray-700 dark:text-gray-300">Oleh-oleh</Text>
                        </View>
                        <Text className="font-semibold text-gray-900 dark:text-white">Rp. {categorySummaryList['Oleh-oleh'].toLocaleString("id-ID")}</Text>
                    </View>
                }

                {categorySummaryList.Lainnya > 0 &&
                    <View className="flex-1 flex-row items-center justify-between gap-2">
                        <View className="flex-row items-center ps-2 gap-2">
                            <View className="w-8 h-8 rounded-lg flex items-center justify-center border bg-gray-100 border-gray-200">
                                <MaterialCommunityIcons name="dots-horizontal" size={18} color="#4b5563" />
                            </View>
                            <Text className="text-gray-700 dark:text-gray-300">Lainnya</Text>
                        </View>
                        <Text className="font-semibold text-gray-900 dark:text-white">Rp. {categorySummaryList.Lainnya.toLocaleString("id-ID")}</Text>
                    </View>
                }
            </View>
        </View>
    )
}
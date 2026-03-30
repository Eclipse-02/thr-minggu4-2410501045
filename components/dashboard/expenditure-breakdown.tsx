import React from 'react'
import { View, Text } from 'react-native'

import ProgressBar from './progress-bar';

import { ExpenseCategory } from '@/types/expenses';

type Props = { 
    categories: Record<ExpenseCategory, number>,
    categoryPercentage: Record<ExpenseCategory, number>,
};

export default function ExpenditureBreakdown({ categories, categoryPercentage }: Props) {
    return (
        <View className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 mb-4 gap-1">
            <Text className="text-xl text-gray-900 dark:text-white font-semibold mb-4">Rincian Pengeluaran</Text>
            {categories.Bensin > 0 &&
                <View key={'Bensin'} className="gap-1 mb-2">
                    <View className="flex-row justify-between items-center text-sm mb-1">
                        <Text className="text-gray-700 dark:text-gray-300">Bensin</Text>
                        <Text className="font-semibold text-gray-900 dark:text-white">Rp. {categories.Bensin.toLocaleString("id-ID")}</Text>
                    </View>
                    <ProgressBar
                        percentage={categoryPercentage.Bensin}
                        bgColor="bg-orange-500"
                    />
                </View>
            }
            {categories.Tol > 0 &&
                <View key={'Tol'} className="gap-1 mb-2">
                    <View className="flex-row justify-between items-center text-sm">
                        <Text className="text-gray-700 dark:text-gray-300">Tol</Text>
                        <Text className="font-semibold text-gray-900 dark:text-white">Rp. {categories.Tol.toLocaleString("id-ID")}</Text>
                    </View>
                    <ProgressBar
                        percentage={categoryPercentage.Tol}
                        bgColor="bg-blue-500"
                    />
                </View>
            }
            {categories['Oleh-oleh'] > 0 &&
                <View key={'Oleh-oleh'} className="gap-1 mb-2">
                    <View className="flex-row justify-between items-center text-sm">
                        <Text className="text-gray-700 dark:text-gray-300">Oleh-oleh</Text>
                        <Text className="font-semibold text-gray-900 dark:text-white">Rp. {categories['Oleh-oleh'].toLocaleString("id-ID")}</Text>
                    </View>
                    <ProgressBar
                        percentage={categoryPercentage['Oleh-oleh']}
                        bgColor="bg-pink-500"
                    />
                </View>
            }
            {categories.Lainnya > 0 &&
                <View key={'Lainnya'} className="gap-1 mb-2">
                    <View className="flex-row justify-between items-center text-sm">
                        <Text className="text-gray-700 dark:text-gray-300">Lainnya</Text>
                        <Text className="font-semibold text-gray-900 dark:text-white">Rp. {categories.Lainnya.toLocaleString("id-ID")}</Text>
                    </View>
                    <ProgressBar
                        percentage={categoryPercentage.Lainnya}
                        bgColor="bg-gray-500"
                    />
                </View>
            }
        </View>
    )
}
import React from 'react'
import { View, Text } from 'react-native'

type Props = {
    totalAmount: number,
    totalTransaction: number,
};

export default function SummaryCard({ totalAmount, totalTransaction }: Props) {
    return (
        <View className="bg-emerald-600 rounded-xl shadow-md p-5 mb-4">
            <Text className="text-xl text-white font-semibold mb-2">Pengeluaran</Text>
            <View className="flex-row items-center justify-between gap-2">
                <View>
                    <Text className="text-md text-emerald-100">Total Pengeluaran</Text>
                    <Text className="text-3xl font-bold text-emerald-100">Rp. {totalAmount.toLocaleString("id-ID")}</Text>
                </View>
                <View className="bg-white/20 rounded-lg px-3 py-1">
                    <Text className="text-2xl text-white font-bold">{totalTransaction}</Text>
                    <Text className="text-md text-white">Transaksi</Text>
                </View>
            </View>
        </View>
    )
}
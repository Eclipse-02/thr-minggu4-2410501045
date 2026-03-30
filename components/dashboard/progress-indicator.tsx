import React from 'react'
import { View, Text } from 'react-native'

import ProgressBar from './progress-bar';

type Props = {
    checklist: number,
    destination: number,
};

export default function ProgressIndicator({ checklist, destination }: Props) {
    const checklistPercentage = Math.round(checklist * 100);
    const destinationPercentage = Math.round(destination * 100);

    return (
        <View className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 mb-4">
            <Text className="text-xl text-gray-900 dark:text-white font-semibold mb-4">Progress</Text>
            <View key={'Checklist'} className="gap-1 mb-2">
                <View className="flex-row justify-between items-center text-sm">
                    <Text className="text-gray-700 dark:text-gray-300">Checklist Barang</Text>
                    <Text className="font-semibold text-gray-900 dark:text-white">{checklistPercentage}%</Text>
                </View>
                <ProgressBar
                    percentage={checklist}
                    bgColor="bg-blue-500"
                />
            </View>
            <View key={'Destination'} className="gap-1 mb-2">
                <View className="flex-row justify-between items-center text-sm mb-1">
                    <Text className="text-gray-700 dark:text-gray-300">Destinasi Dikunjungi</Text>
                    <Text className="font-semibold text-gray-900 dark:text-white">{destinationPercentage}%</Text>
                </View>
                <ProgressBar
                    percentage={destination}
                    bgColor="bg-purple-500"
                />
            </View>
        </View>
    )
}
import React from 'react'
import { View, Text } from 'react-native'

type Props = {
    title: string,
    subtitle: string,
    checked: number,
    total: number,
    theme: "blue" | "purple",
};

const themeStyles = {
    blue: {
        bg: "bg-blue-600 dark:bg-blue-700",
        text: "text-blue-100",
    },
    purple: {
        bg: "bg-purple-600 dark:bg-purple-700",
        text: "text-purple-100",
    },
};

export default function HeaderDesc({ title, subtitle, checked, total, theme }: Props) {
    const styles = themeStyles[theme];

    return (
        <View className={`${styles.bg} rounded-xl shadow-md p-5 mb-4`}>
            <Text className="text-xl text-white font-semibold mb-2">{title}</Text>
            <View className="flex-row items-center gap-2">
                <View className="bg-white/20 rounded-lg px-3 py-1">
                    <Text className="text-2xl text-white font-bold"> {checked}
                        <Text className="text-sm ml-1">/ {total}</Text>
                    </Text>
                </View>
                <Text className={`${styles.text}`}>{subtitle}</Text>
            </View>
        </View>
    )
}
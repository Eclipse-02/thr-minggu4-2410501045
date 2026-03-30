import React from 'react'
import { View, Text } from 'react-native'

interface Props {
    title: string,
    subtitle: string,
    IconComponent: React.ComponentType<{ name: string, size: number, color?: string, className?: string }>,
    IconName: string,
    IconSize: number,
    IconColor?: string,
    iconClassName?: string,
};

export default function EmptyListCard({ 
    title, 
    subtitle, 
    IconComponent,
    IconName,
    IconSize = 18,
    IconColor = "#000000",
    iconClassName,
}: Props) {
    return (
        <View className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8 items-center">
            <IconComponent
                name={IconName}
                size={IconSize}
                color={IconColor}
                className={iconClassName}
            />
            <Text className="text-gray-500 dark:text-gray-400">{title}</Text>
            <Text className="text-sm text-gray-400 dark:text-gray-500 mt-1">{subtitle}</Text>
        </View>
    )
}
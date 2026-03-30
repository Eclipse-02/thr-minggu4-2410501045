import React from 'react';
import { GestureResponderEvent, Text, TouchableOpacity, View } from 'react-native'

import Feather from '@expo/vector-icons/Feather';

interface Props {
    name: string,
    checked: boolean,
    toggleItem: (event: GestureResponderEvent) => void,
    removeItem: (event: GestureResponderEvent) => void,
    theme: "blue" | "purple",
    checkShape: "square" | "circle",
    IconComponent?: React.ComponentType<{ name: string, size: number, color?: string, className?: string }>,
    IconName?: string,
    IconSize?: number,
    IconColor?: string,
    iconClassName?: string,
};

const themeStyles = {
    blue: "border-blue-600 dark:border-blue-500 bg-blue-600 dark:bg-blue-500",
    purple: "border-purple-600 dark:border-purple-500 bg-purple-600 dark:bg-purple-500",
    square: "rounded-md",
    circle: "rounded-full",
};

export default function DataItem({
    name,
    checked,
    toggleItem,
    removeItem,
    theme,
    checkShape,
    IconComponent,
    IconName,
    IconColor,
    IconSize,
    iconClassName,
}: Props) {
    const styleColor = themeStyles[theme];
    const styleShape = themeStyles[checkShape];

    return (
        <View className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 flex-row items-center justify-between gap-3">
            <View className={`flex-row ${IconComponent ? "gap-1" : "gap-3"}`}>
                <TouchableOpacity onPress={toggleItem} className={`w-6 h-6 ${styleShape} border-2 border-gray-300 dark:border-gray-600 items-center justify-center ${checked && styleColor}`}>
                    {checked && (
                        <Feather name="check" size={18} color="white" />
                    )}
                </TouchableOpacity>
                {IconComponent && IconName && IconSize &&
                    <IconComponent name={IconName} size={IconSize} color={IconColor} className={iconClassName} />
                }
                <Text className={`${checked ? 'line-through text-gray-400 dark:text-gray-500' : 'text-gray-900 dark:text-white'}`}>{name}</Text>
            </View>

            <TouchableOpacity onPress={removeItem} className="p-2 rounded-lg">
                <Feather name="trash-2" size={24} color="#ef4444" />
            </TouchableOpacity>
        </View>
    )
}
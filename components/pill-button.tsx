import React from 'react'
import { Text, TouchableOpacity, GestureResponderEvent } from 'react-native'

import { cssInterop } from 'nativewind';
import Feather from '@expo/vector-icons/Feather';

type Props = {
    title: string,
    onPress: (event: GestureResponderEvent) => void,
    theme: "blue" | "purple",
};

cssInterop(Feather, {
    className: {
        target: "style",
        nativeStyleToProp: {
            color: true,
        }
    }
});

const themeStyles = {
    blue: {
        border: "border-blue-200 dark:border-blue-700",
        text: "text-blue-700 dark:text-blue-300",
    },
    purple: {
        border: "border-purple-200 dark:border-purple-700",
        text: "text-purple-700 dark:text-purple-300",
    },
};

export default function PillButton({ title, onPress, theme }: Props) {
    const styles = themeStyles[theme];

    return (
        <TouchableOpacity
            onPress={onPress}
            className={`bg-white dark:bg-gray-800 px-3 py-1.5 rounded-full border ${styles.border} flex-row items-center`}>
            <Feather name="plus" size={14} className={styles.text} />
            <Text className={`text-sm ${styles.text} font-semibold ms-1`}>{title}</Text>
        </TouchableOpacity>
    )
}
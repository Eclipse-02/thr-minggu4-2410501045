import React from 'react'
import { View, Text } from 'react-native'

import PillButton from './pill-button';
import useChecklistActions from '@/hooks/useChecklistActions';
import useDestinationActions from '@/hooks/useDestinationActions';

type Props = {
    title: string,
    itemList: Array<string>,
    theme: "blue" | "purple",
    hookUsage: "checklist" | "destination",
};

const themeStyles = {
    blue: {
        bg: "bg-blue-50 dark:bg-blue-900/20",
        border: "border-blue-200 dark:border-blue-800/50",
        text: "text-blue-900 dark:text-blue-200",
    },
    purple: {
        bg: "bg-purple-50 dark:bg-purple-900/20",
        border: "border-purple-200 dark:border-purple-800/50",
        text: "text-purple-900 dark:text-purple-200",
    },
};

export default function QuickAdd({ title, itemList, theme, hookUsage }: Props) {
    const styles = themeStyles[theme];
    const { addItem: addChecklistItem } = useChecklistActions();
    const { addItem: addDestinationItem } = useDestinationActions();

    return (
        <View className={`${styles.bg} rounded-xl p-4 border ${styles.border} shadow-md`}>
            <Text className={`font-semibold text-md ${styles.text} mb-2`}>{title}</Text>
            <View className="flex-row flex-wrap gap-2">
                {itemList.map((item) => (
                    <PillButton
                        key={item}
                        title={item}
                        onPress={() => {
                            hookUsage === "checklist"
                            ? addChecklistItem(item) 
                            : addDestinationItem(item)}
                        }
                        theme={theme}
                    />
                ))}
            </View>
        </View>
    )
}
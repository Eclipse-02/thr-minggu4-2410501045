import React, { useCallback } from 'react'
import { View } from 'react-native'

import { useFocusEffect } from 'expo-router';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    Easing,
} from 'react-native-reanimated';

type Props = {
    percentage: number,
    bgColor: string,
};

export default function ProgressBar({ percentage, bgColor }: Props) {
    const width = useSharedValue(0);
    const percent = Math.round(percentage * 100);

    useFocusEffect(
        useCallback(() => {
            width.value = 0;

            width.value = withTiming(percent, {
                duration: 1000,
                easing: Easing.out(Easing.cubic),
            });

            return () => {
                width.value = 0;
            };
        }, [percent])
    );

    const animatedStyle = useAnimatedStyle(() => {
        return {
            width: `${width.value}%`,
        };
    });

    return (
        <View className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <Animated.View
                className={`${bgColor} h-2 rounded-full`}
                style={animatedStyle} />
        </View>
    )
}
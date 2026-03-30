import React, { useState } from 'react'
import { View, ScrollView } from 'react-native'

import { SafeAreaView } from 'react-native-safe-area-context';
import Feather from '@expo/vector-icons/Feather';

import Header from '@/components/header';
import QuickAdd from '@/components/quick-add';
import DataItem from '@/components/data-item';
import HeaderDesc from '@/components/header-desc';
import SingleForm from '@/components/single-form';
import EmptyListCard from '@/components/empty-list-card';

import useChecklistActions from "@/hooks/useChecklistActions";

const recommendedList = [
    'Pakaian',
    'Obat-obatan',
    'Dokumen',
    'Charger HP',
    'Cemilan',
    'Air Minum',
];

const FeatherIconWrapper = (props: { name: string; size: number; color?: string; className?: string }) => (
    <Feather name={props.name as any} size={props.size} color={props.color} />
);

export default function Checklist() {
    const {
        items,
        addItem,
        toggleItem,
        removeItem,
        totalItems,
        checkedItems,
    } = useChecklistActions();

    const [input, setInput] = useState("");

    return (
        <ScrollView
            className="flex-1"
            showsVerticalScrollIndicator={false}
        >
            <View className="h-screen flex-col bg-gray-50 dark:bg-gray-900">
                <View className="p-4 grid-4">
                    {/* Header Description */}
                    <HeaderDesc
                        title="Checklist Barang"
                        subtitle="Barang sudah siap"
                        checked={checkedItems}
                        total={totalItems}
                        theme="blue"
                    />

                    {/* Checklist Form */}
                    <SingleForm
                        title="Tambah Barang Baru"
                        value={input}
                        onChangeText={setInput}
                        placeholder="Contoh: Pakaian, Obat-obatan"
                        onPress={() => {
                            addItem(input);
                            setInput("");
                        }}
                        theme="blue"
                    />

                    {/* Checklist Items */}
                    <View className="gap-2 mb-4">
                        {items.length === 0 ? (
                            <EmptyListCard
                                title="Belum ada barang dalam checklist"
                                subtitle="Tambahkan barang yang perlu dibawa"
                                IconComponent={FeatherIconWrapper}
                                IconName="check"
                                IconSize={36}
                                IconColor="#9ca3af"
                                iconClassName="mb-2 text-gray-400"
                            />
                        ) : (
                            items.map((item) => (
                                <DataItem
                                    key={item.id}
                                    name={item.name}
                                    checked={item.checked}
                                    toggleItem={() => toggleItem(item.id)}
                                    removeItem={() => removeItem(item.id)}
                                    theme="blue"
                                    checkShape="square"
                                />
                            ))
                        )}
                    </View>

                    {/* Quick Add Suggestions */}
                    {items.length === 0 &&
                        <QuickAdd
                            title="Saran Barang Bawaan"
                            itemList={recommendedList}
                            theme="blue"
                            hookUsage="checklist"
                        />
                    }

                </View>
            </View>
        </ScrollView>
    )
}
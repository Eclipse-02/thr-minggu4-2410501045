import React, { useState } from 'react'
import { View, Text, ScrollView } from 'react-native'

import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import Header from '@/components/header';
import QuickAdd from '@/components/quick-add';
import DataItem from '@/components/data-item';
import HeaderDesc from '@/components/header-desc';
import SingleForm from '@/components/single-form';
import EmptyListCard from '@/components/empty-list-card';

import useDestinationActions from "@/hooks/useDestinationActions";

const recommendedList = [
  'Rumah Orang Tua',
  'Rumah Saudara',
  'Masjid',
  'Makam Keluarga',
  'Tempat Wisata',
];

const MaterialIconWrapper = (props: { name: string; size: number; color?: string; className?: string }) => (
  <MaterialIcons name={props.name as any} size={props.size} color={props.color} />
);

export default function Destination() {
  const {
    items,
    addItem,
    toggleItem,
    removeItem,
    totalItems,
    visitedItems,
  } = useDestinationActions();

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
            title="Daftar Destinasi"
            subtitle="Tempat dikunjungi"
            checked={visitedItems}
            total={totalItems}
            theme="purple"
          />

          {/* Destination Form */}
          <SingleForm
            title="Tambah Destinasi Baru"
            value={input}
            onChangeText={setInput}
            placeholder="Contoh: Rumah Nenek, dll"
            onPress={() => {
              addItem(input);
              setInput("");
            }}
            theme="purple"
          />

          {/* Destination Items */}
          <View className="gap-2 mb-4">
            {items.length === 0 ? (
              <EmptyListCard
                title="Belum ada destinasi"
                subtitle="Tambahkan tempat yang ingin dikunjungi"
                IconComponent={MaterialIconWrapper}
                IconName="location-pin"
                IconSize={36}
                IconColor="#9ca3af"
                iconClassName="mb-2 text-gray-400"
              />
            ) : (
              <>
                {items.filter((i) => !i.visited).length > 0 && (
                  <View>
                    <Text className="text-sm font-semibold text-gray-500 mb-2 px-1">Belum Dikunjungi</Text>
                    <View className="gap-2">
                      {items.filter((i) => !i.visited).map((item) => (
                        <DataItem
                          key={item.id}
                          name={item.name}
                          checked={false}
                          toggleItem={() => toggleItem(item.id)}
                          removeItem={() => removeItem(item.id)}
                          theme="purple"
                          checkShape="circle"
                          IconComponent={MaterialIconWrapper}
                          IconName="location-pin"
                          IconSize={18}
                          IconColor="#9ca3af"
                        />
                      ))}
                    </View>
                  </View>
                )}

                {visitedItems > 0 && (
                  <View>
                    <Text className="text-sm font-semibold text-gray-500 mb-2 px-1">Sudah Dikunjungi</Text>
                    <View className="gap-2">
                      {items.filter((i) => i.visited).map((item) => (
                        <DataItem
                          key={item.id}
                          name={item.name}
                          checked={true}
                          toggleItem={() => toggleItem(item.id)}
                          removeItem={() => removeItem(item.id)}
                          theme="purple"
                          checkShape="circle"
                          IconComponent={MaterialIconWrapper}
                          IconName="location-pin"
                          IconSize={18}
                          IconColor="#9333ea"
                        />
                      ))}
                    </View>
                  </View>
                )}
              </>
            )}

          </View>

          {/* Quick Add Suggestions */}
          {items.length === 0 &&
            <QuickAdd
              title="Saran Barang Bawaan"
              itemList={recommendedList}
              theme="purple"
              hookUsage="destination"
            />
          }

        </View>
      </View>
    </ScrollView>
  )
}
import React, { useState } from 'react'
import { View, Text, ScrollView, TouchableOpacity } from 'react-native'

import { SafeAreaView } from 'react-native-safe-area-context';
import Feather from '@expo/vector-icons/Feather';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import Header from '@/components/header';
import EmptyListCard from '@/components/empty-list-card';
import SummaryCard from '@/components/expenses/summary-card';
import ExpenseForm from '@/components/expenses/expense-form';
import CategorySummary from '@/components/expenses/category-summary';
import ExpenseItem from '@/components/expenses/expense-data-item';

import useExpenseActions from '@/hooks/useExpenseActions';

export default function Expenses() {
  const {
    items,
    totalAmount,
    totalTransactions,
    categorySummary,
  } = useExpenseActions();

  const MaterialIconWrapper = (props: { name: string; size: number; color?: string; className?: string }) => (
    <MaterialIcons name={props.name as any} size={props.size} color={props.color} />
  );

  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <ScrollView
      className="flex-1"
      showsVerticalScrollIndicator={false}
    >
      <View className="h-screen flex-col bg-gray-50 dark:bg-gray-900">
        <View className="p-4 flex-1">
          {/* Card Header */}
          <SummaryCard
            totalAmount={totalAmount}
            totalTransaction={totalTransactions}
          />

          {/* Add Button */}
          {!isFormOpen && (
            <TouchableOpacity onPress={() => setIsFormOpen(true)} className="flex-row w-full bg-emerald-600 dark:bg-emerald-500 text-white px-4 py-3 rounded-lg items-center justify-center gap-2 shadow-md mb-4">
              <Feather name="plus" size={24} color="white" />
              <Text className="text-white font-semibold">Tambah Pengeluaran</Text>
            </TouchableOpacity>
          )}

          {/* Add Form */}
          {isFormOpen && (
            <ExpenseForm
              updateIsFormOpen={setIsFormOpen}
            />
          )}

          {/* Expenses Items */}
          <View className="gap-2 mb-4">
            {items.length === 0 ? (
              <EmptyListCard
                title="Belum ada pengeluaran tercatat"
                subtitle="Catat setiap pengeluaran selama perjalanan"
                IconComponent={MaterialIconWrapper}
                IconName="account-balance-wallet"
                IconSize={36}
                IconColor="#9ca3af"
                iconClassName="mb-2 text-gray-400"
              />
            ) : (
              items.map((item) => (
                <ExpenseItem
                  key={item.id}
                  item={item}
                />
              ))
            )}
          </View>

          {/* Summary per Categories */}
          {items.length > 0 &&
            <CategorySummary
              categorySummaryList={categorySummary}
            />
          }
        </View>
      </View>
    </ScrollView>
  )
}
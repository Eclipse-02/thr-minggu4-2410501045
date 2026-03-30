import React from 'react';
import { ScrollView, View } from 'react-native';

import '@/global.css'
import { SafeAreaView } from 'react-native-safe-area-context';

import Header from '@/components/header';
import QuickTips from '@/components/dashboard/quick-tips';
import SummaryCard from '@/components/dashboard/summary-card';
import ProgressIndicator from '@/components/dashboard/progress-indicator';
import ExpenditureBreakdown from '@/components/dashboard/expenditure-breakdown';

import useChecklistActions from '@/hooks/useChecklistActions';
import useDestinationActions from '@/hooks/useDestinationActions';
import useExpenseActions from '@/hooks/useExpenseActions';

export default function Dashboard() {
  const {
    totalItems: checklistTotalItems,
    progress: checklistProgress,
    checkedItems,
  } = useChecklistActions();
  const {
    totalItems: visitedTotalItems,
    progress: destinationProgress,
    visitedItems,
  } = useDestinationActions();
  const {
    totalAmount,
    categorySummary,
    categoryPercentage,
  } = useExpenseActions();

  return (
    <ScrollView 
      className="flex-1"
      showsVerticalScrollIndicator={false}
    >
      <View className="h-screen flex-col bg-gray-50 dark:bg-gray-900">
        <View className="p-4 grid-4">
          {/* Summary Cards */}
          <SummaryCard
            checked={checkedItems}
            checkedTotal={checklistTotalItems}
            visited={visitedItems}
            visitedTotal={visitedTotalItems}
            totalAmount={totalAmount}
          />

          {/* Expenditure Breakdown */}
          {totalAmount > 0 &&
            <ExpenditureBreakdown
              categories={categorySummary}
              categoryPercentage={categoryPercentage}
            />
          }

          {/* Progress Indicators */}
          <ProgressIndicator
            checklist={checklistProgress}
            destination={destinationProgress}
          />

          {/* Quick Tips */}
          <QuickTips />
        </View>
      </View>
    </ScrollView>
  );
}

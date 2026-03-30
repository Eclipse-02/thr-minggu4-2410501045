import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { SafeAreaView } from 'react-native-safe-area-context';
import { withLayoutContext } from "expo-router";
import 'react-native-reanimated';

import { ChecklistProvider } from '@/context/ChecklistContext';
import { DestinationProvider } from "@/context/DestinationContext";
import { ExpenseProvider } from '@/context/ExpensesContext';
import { ThemeProvider } from '@/context/ThemeContext';
import useTheme from "@/hooks/useTheme";

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Header from '@/components/header';

export const unstable_settings = {
  anchor: '(tabs)',
};

const Tab = createMaterialTopTabNavigator();

const TopTabs = withLayoutContext(Tab.Navigator);

function TabLayout() {
  const { theme } = useTheme();

  return (
    <TopTabs
      screenOptions={{
        swipeEnabled: true,
        tabBarActiveTintColor: theme === "dark" ? "#34d399" : "#059669",
        tabBarInactiveTintColor: theme === "dark" ? "#9ca3af" : "#4b5563",
        tabBarStyle: {
          backgroundColor: theme === "dark" ? "#1f2937" : "#ecfdf5",
        },
        tabBarIndicatorStyle: {
          backgroundColor: theme === "dark" ? "#34d399" : "#059669",
        },
        tabBarLabelStyle: {
          fontSize: 12,
        }
      }}>
      <TopTabs.Screen
        name="dashboard"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color }: { color: string }) => <MaterialIcons name="dashboard" size={24} color={color} />,
        }}
      />
      <TopTabs.Screen
        name="checklist"
        options={{
          title: 'Checklist',
          tabBarIcon: ({ color }: { color: string }) => <MaterialIcons name="checklist" size={24} color={color} />,
        }}
      />
      <TopTabs.Screen
        name="destination"
        options={{
          title: 'Destinasi',
          tabBarIcon: ({ color }: { color: string }) => <MaterialIcons name="location-pin" size={24} color={color} />,
        }}
      />
      <TopTabs.Screen
        name="expenses"
        options={{
          title: 'Pengeluaran',
          tabBarIcon: ({ color }: { color: string }) => <MaterialIcons name="account-balance-wallet" size={24} color={color} />,
        }}
      />
    </TopTabs>
  );
}

export default function RootLayout() {

  return (
    <SafeAreaView className="flex-1">
      <ThemeProvider>
        <ChecklistProvider>
          <DestinationProvider>
            <ExpenseProvider>
              <Header />
                <TabLayout />
            </ExpenseProvider>
          </DestinationProvider>
        </ChecklistProvider>
      </ThemeProvider>
    </SafeAreaView>
  );
}

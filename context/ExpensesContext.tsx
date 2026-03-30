import React, {
    createContext,
    useReducer,
    useContext,
    useEffect,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
    ExpenseState,
    ExpenseAction,
    ExpenseItem,
} from "@/types/expenses";
import {
    expenseReducer,
    initialState,
} from "./ExpensesReducer";

const STORAGE_KEY = "EXPENSE_ITEMS";

type ExpenseContextType = {
    state: ExpenseState;
    dispatch: React.Dispatch<ExpenseAction>;
};

const ExpenseContext = createContext<ExpenseContextType | undefined>(
    undefined
);

export function ExpenseProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [state, dispatch] = useReducer(
        expenseReducer,
        initialState
    );

    // Load
    useEffect(() => {
        const load = async () => {
            try {
                const json = await AsyncStorage.getItem(STORAGE_KEY);
                if (json) {
                    const parsed: ExpenseItem[] = JSON.parse(json);
                    dispatch({ type: "SET_ITEMS", payload: parsed });
                }
            } catch (e) {
                console.error("Load expense failed", e);
            }
        };
        load();
    }, []);

    // Save
    useEffect(() => {
        const save = async () => {
            try {
                await AsyncStorage.setItem(
                    STORAGE_KEY,
                    JSON.stringify(state.items)
                );
            } catch (e) {
                console.error("Save expense failed", e);
            }
        };
        save();
    }, [state.items]);

    return (
        <ExpenseContext.Provider value={{ state, dispatch }}>
            {children}
        </ExpenseContext.Provider>
    );
}

export function useExpenseContext() {
    const context = useContext(ExpenseContext);
    if (!context) {
        throw new Error("useExpenseContext must be used inside provider");
    }
    return context;
}
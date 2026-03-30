import { useMemo } from "react";
import { useExpenseContext } from "@/context/ExpensesContext";
import { ExpenseCategory } from "@/types/expenses";

export default function useExpenseActions() {
    const { state, dispatch } = useExpenseContext();

    const addItem = (
        category: ExpenseCategory,
        description: string,
        amount: number
    ) => {
        if (!description.trim() || amount <= 0) return;

        dispatch({
            type: "ADD_ITEM",
            payload: { category, description, amount },
        });
    };

    const removeItem = (id: string) => {
        dispatch({ type: "REMOVE_ITEM", payload: id });
    };

    const clearAll = () => {
        dispatch({ type: "CLEAR_ALL" });
    };

    const totalAmount = useMemo(() => {
        return state.items.reduce((sum, item) => sum + item.amount, 0);
    }, [state.items]);

    const totalTransactions = state.items.length;

    const categorySummary = useMemo(() => {
        const result: Record<ExpenseCategory, number> = {
            Bensin: 0,
            Tol: 0,
            "Oleh-oleh": 0,
            Lainnya: 0,
        };

        for (const item of state.items) {
            result[item.category] += item.amount;
        }

        return result;
    }, [state.items]);

    const categoryPercentage = useMemo(() => {
        const result: Record<ExpenseCategory, number> = {
            Bensin: 0,
            Tol: 0,
            "Oleh-oleh": 0,
            Lainnya: 0,
        };

        if (totalAmount === 0) return result;

        for (const key in categorySummary) {
            result[key as ExpenseCategory] =
                categorySummary[key as ExpenseCategory] / totalAmount;
        }

        return result;
    }, [categorySummary, totalAmount]);

    return {
        items: state.items,
        addItem,
        removeItem,
        clearAll,
        totalAmount,
        totalTransactions,
        categorySummary,
        categoryPercentage,
    };
}
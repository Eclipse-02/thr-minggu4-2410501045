import { ExpenseState, ExpenseAction } from "@/types/expenses";

export const initialState: ExpenseState = {
    items: [],
};

export function expenseReducer(
    state: ExpenseState,
    action: ExpenseAction
): ExpenseState {
    switch (action.type) {
        case "SET_ITEMS":
            return { ...state, items: action.payload };

        case "ADD_ITEM":
            return {
                ...state,
                items: [
                    ...state.items,
                    {
                        id: Date.now().toString(),
                        createdAt: new Date().toISOString(),
                        ...action.payload,
                    },
                ],
            };

        case "REMOVE_ITEM":
            return {
                ...state,
                items: state.items.filter(
                    (item) => item.id !== action.payload
                ),
            };

        case "CLEAR_ALL":
            return initialState;

        default:
            return state;
    }
}
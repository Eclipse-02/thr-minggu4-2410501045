import {
    ChecklistState,
    ChecklistAction,
} from "@/types/checklist";

export const initialState: ChecklistState = {
    items: [],
};

export function checklistReducer(
    state: ChecklistState,
    action: ChecklistAction
): ChecklistState {
    switch (action.type) {
        case "SET_ITEMS":
            return {
                ...state,
                items: action.payload,
            };

        case "ADD_ITEM":
            if (!action.payload.trim()) return state;

            return {
                ...state,
                items: [
                    ...state.items,
                    {
                        id: Date.now().toString(),
                        name: action.payload,
                        checked: false,
                    },
                ],
            };

        case "TOGGLE_ITEM":
            return {
                ...state,
                items: state.items.map((item) =>
                    item.id === action.payload
                        ? { ...item, checked: !item.checked }
                        : item
                ),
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
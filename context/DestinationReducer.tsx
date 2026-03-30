import {
    DestinationState,
    DestinationAction,
} from "@/types/destination";

export const initialState: DestinationState = {
    items: [],
};

export function destinationReducer(
    state: DestinationState,
    action: DestinationAction
): DestinationState {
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
                        visited: false,
                    },
                ],
            };

        case "TOGGLE_ITEM":
            return {
                ...state,
                items: state.items.map((item) =>
                    item.id === action.payload
                        ? { ...item, visited: !item.visited }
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
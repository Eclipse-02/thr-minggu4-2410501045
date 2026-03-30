import { useMemo } from "react";
import { useDestinationContext } from "@/context/DestinationContext";

export default function useDestinationActions() {
    const { state, dispatch } = useDestinationContext();

    const addItem = (name: string) => {
        dispatch({ type: "ADD_ITEM", payload: name });
    };

    const toggleItem = (id: string) => {
        dispatch({ type: "TOGGLE_ITEM", payload: id });
    };

    const removeItem = (id: string) => {
        dispatch({ type: "REMOVE_ITEM", payload: id });
    };

    const clearAll = () => {
        dispatch({ type: "CLEAR_ALL" });
    };

    const totalItems = state.items.length;

    const visitedItems = useMemo(
        () => state.items.filter((item) => item.visited).length,
        [state.items]
    );

    const progress = totalItems === 0
        ? 0
        : visitedItems / totalItems;

    return {
        items: state.items,
        addItem,
        toggleItem,
        removeItem,
        clearAll,
        totalItems,
        visitedItems,
        progress,
    };
}
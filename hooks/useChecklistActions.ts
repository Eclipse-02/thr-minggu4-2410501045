import { useChecklistContext } from "@/context/ChecklistContext";

export default function useChecklistActions() {
    const { state, dispatch } = useChecklistContext();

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

    const checkedItems = state.items.filter(
        (item) => item.checked
    ).length;

    const progress = totalItems === 0
        ? 0
        : checkedItems / totalItems;

    return {
        items: state.items,
        addItem,
        toggleItem,
        removeItem,
        clearAll,
        totalItems,
        checkedItems,
        progress,
    };
}
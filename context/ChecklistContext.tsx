import React, {
    createContext,
    useReducer,
    useContext,
    useEffect,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
    ChecklistState,
    ChecklistAction,
} from "@/types/checklist";
import {
    checklistReducer,
    initialState,
} from "./ChecklistReducer";

// --- Storage Key ---
const STORAGE_KEY = "CHECKLIST_ITEMS";

// --- Context Type ---
type ChecklistContextType = {
    state: ChecklistState;
    dispatch: React.Dispatch<ChecklistAction>;
};

// --- Create Context ---
const ChecklistContext = createContext<ChecklistContextType | undefined>(
    undefined
);

// --- Provider ---
export function ChecklistProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [state, dispatch] = useReducer(
        checklistReducer,
        initialState
    );

    // --- Load from AsyncStorage ---
    useEffect(() => {
        const loadData = async () => {
            try {
                const json = await AsyncStorage.getItem(STORAGE_KEY);
                if (json) {
                    const parsed = JSON.parse(json);
                    dispatch({ type: "SET_ITEMS", payload: parsed });
                }
            } catch (e) {
                console.error("Failed to load checklist", e);
            }
        };

        loadData();
    }, []);

    // --- Save to AsyncStorage ---
    useEffect(() => {
        const saveData = async () => {
            try {
                await AsyncStorage.setItem(
                    STORAGE_KEY,
                    JSON.stringify(state.items)
                );
            } catch (e) {
                console.error("Failed to save checklist", e);
            }
        };

        saveData();
    }, [state.items]);

    return (
        <ChecklistContext.Provider value={{ state, dispatch }}>
            {children}
        </ChecklistContext.Provider>
    );
}

// --- Hook (base) ---
export function useChecklistContext() {
    const context = useContext(ChecklistContext);
    if (!context) {
        throw new Error(
            "useChecklistContext must be used inside ChecklistProvider"
        );
    }
    return context;
}
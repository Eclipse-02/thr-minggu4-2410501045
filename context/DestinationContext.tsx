import React, {
    createContext,
    useReducer,
    useContext,
    useEffect,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
    DestinationState,
    DestinationAction,
    DestinationItem,
} from "@/types/destination";
import {
    destinationReducer,
    initialState,
} from "./DestinationReducer";

const STORAGE_KEY = "DESTINATION_ITEMS";

type DestinationContextType = {
    state: DestinationState;
    dispatch: React.Dispatch<DestinationAction>;
};

const DestinationContext = createContext<
    DestinationContextType | undefined
>(undefined);

export function DestinationProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [state, dispatch] = useReducer(
        destinationReducer,
        initialState
    );

    // Load
    useEffect(() => {
        const load = async () => {
            try {
                const json = await AsyncStorage.getItem(STORAGE_KEY);
                if (json) {
                    const parsed: DestinationItem[] = JSON.parse(json);
                    dispatch({ type: "SET_ITEMS", payload: parsed });
                }
            } catch (e) {
                console.error("Load destination failed", e);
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
                console.error("Save destination failed", e);
            }
        };

        save();
    }, [state.items]);

    return (
        <DestinationContext.Provider value={{ state, dispatch }}>
            {children}
        </DestinationContext.Provider>
    );
}

export function useDestinationContext() {
    const context = useContext(DestinationContext);
    if (!context) {
        throw new Error(
            "useDestinationContext must be used within DestinationProvider"
        );
    }
    return context;
}
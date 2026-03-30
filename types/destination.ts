export type DestinationItem = {
    id: string;
    name: string;
    visited: boolean;
};

export type DestinationState = {
    items: DestinationItem[];
};

export type DestinationAction =
    | { type: "SET_ITEMS"; payload: DestinationItem[] }
    | { type: "ADD_ITEM"; payload: string }
    | { type: "TOGGLE_ITEM"; payload: string }
    | { type: "REMOVE_ITEM"; payload: string }
    | { type: "CLEAR_ALL" };
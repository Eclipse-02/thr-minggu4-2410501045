export type ChecklistItem = {
    id: string;
    name: string;
    checked: boolean;
};

export type ChecklistState = {
    items: ChecklistItem[];
};

export type ChecklistAction =
    | { type: "SET_ITEMS"; payload: ChecklistItem[] }
    | { type: "ADD_ITEM"; payload: string }
    | { type: "TOGGLE_ITEM"; payload: string }
    | { type: "REMOVE_ITEM"; payload: string }
    | { type: "CLEAR_ALL" };
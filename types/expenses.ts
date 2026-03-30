export type ExpenseCategory =
    | "Bensin"
    | "Tol"
    | "Oleh-oleh"
    | "Lainnya";

export type ExpenseItem = {
    id: string;
    category: ExpenseCategory;
    description: string;
    amount: number;
    createdAt: string;
};

export type ExpenseState = {
    items: ExpenseItem[];
};

export type ExpenseAction =
    | { type: "SET_ITEMS"; payload: ExpenseItem[] }
    | { type: "ADD_ITEM"; payload: Omit<ExpenseItem, "id" | "createdAt"> }
    | { type: "REMOVE_ITEM"; payload: string }
    | { type: "CLEAR_ALL" };
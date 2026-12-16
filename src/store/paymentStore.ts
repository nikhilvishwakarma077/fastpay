
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import type {
    PaymentStatus,
    Transaction,
} from "../types/payment";

interface PaymentStore {
    status: PaymentStatus;
    currentTransactionId: string | null;
    currentAttempt: number;
    transactions: Transaction[];
    failureReason: string | null;

    beginTransaction: (transaction: Transaction) => void;

    updateTransaction: (
        transactionId: string,
        updates: Partial<Transaction>
    ) => void;

    setPaymentStatus: (
        status: PaymentStatus,
        failureReason?: string | null
    ) => void;

    incrementAttempt: () => void;

    resetPayment: () => void;
}

const initialState = {
    status: "idle" as PaymentStatus,
    currentTransactionId: null,
    currentAttempt: 0,
    failureReason: null,
};

export const usePaymentStore = create<PaymentStore>()(
    persist(
        (set, get) => ({
            ...initialState,
            transactions: [],

            beginTransaction: (transaction) => {
                set((state) => ({
                    status: "processing",
                    currentTransactionId: transaction.id,
                    currentAttempt: transaction.attempts,
                    failureReason: null,
                    transactions: [
                        transaction,
                        ...state.transactions.filter(
                            (item) => item.id !== transaction.id
                        ),
                    ],
                }));
            },

            updateTransaction: (transactionId, updates) => {
                set((state) => ({
                    transactions: state.transactions.map((transaction) =>
                        transaction.id === transactionId
                            ? { ...transaction, ...updates }
                            : transaction
                    ),
                }));
            },

            setPaymentStatus: (status, failureReason = null) => {
                const { currentTransactionId } = get();

                set((state) => ({
                    status,
                    failureReason,
                    transactions: state.transactions.map((transaction) =>
                        transaction.id === currentTransactionId
                            ? {
                                ...transaction,
                                status,
                                failureReason: failureReason ?? undefined,
                            }
                            : transaction
                    ),
                }));
            },

            incrementAttempt: () => {
                const { currentTransactionId } = get();

                set((state) => {
                    const nextAttempt = state.currentAttempt + 1;

                    return {
                        currentAttempt: nextAttempt,
                        transactions: state.transactions.map((transaction) =>
                            transaction.id === currentTransactionId
                                ? {
                                    ...transaction,
                                    attempts: nextAttempt,
                                    status: "processing",
                                    failureReason: undefined,
                                    timestamp: new Date().toISOString(),
                                }
                                : transaction
                        ),
                    };
                });
            },

            resetPayment: () => {
                set({
                    ...initialState,
                });
            },
        }),
        {
            name: "fastpay-transactions",
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                transactions: state.transactions,
            }),
        }
    )
);


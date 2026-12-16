
import { useCallback, useRef } from "react";

import { detectCardType } from "../utils/cardUtils";
import { processPayment } from "../services/mockGateway";
import { usePaymentStore } from "../store/paymentStore";

import type {
  PaymentFormData,
  PaymentPayload,
  Transaction,
} from "../types/payment";

const REQUEST_TIMEOUT = 6000;
const MAX_ATTEMPTS = 3;

const createPayload = (
  data: PaymentFormData,
  transactionId: string
): PaymentPayload => {
  const [expiryMonth, expiryYear] = data.expiryDate.split("/");

  return {
    transactionId,
    cardholderName: data.cardholderName.trim(),
    cardNumber: data.cardNumber.replace(/\D/g, ""),
    expiryMonth,
    expiryYear,
    cvv: data.cvv,
    amount: data.amount,
    currency: data.currency,
    cardType: detectCardType(data.cardNumber),
  };
};

export const usePayment = () => {
  const controllerRef = useRef<AbortController | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sensitive card data stays in memory only.
  const paymentDataRef = useRef<PaymentFormData | null>(null);

  const {
    status,
    currentTransactionId,
    currentAttempt,
    beginTransaction,
    updateTransaction,
    setPaymentStatus,
    incrementAttempt,
  } = usePaymentStore();

  const runPayment = useCallback(
    async (payload: PaymentPayload) => {
      const controller = new AbortController();
      controllerRef.current = controller;

      timeoutRef.current = setTimeout(() => {
        controller.abort();
      }, REQUEST_TIMEOUT);

      try {
        const result = await processPayment(
          payload,
          controller.signal
        );

        if (controller.signal.aborted) return;

        if (result.status === "success") {
          setPaymentStatus("success");
          paymentDataRef.current = null;
        } else {
          setPaymentStatus(
            "failed",
            result.failureReason ?? "Payment declined"
          );
        }
      } catch (error) {
        if (
          error instanceof DOMException &&
          error.name === "AbortError"
        ) {
          setPaymentStatus(
            "timeout",
            "Payment request timed out. Please try again."
          );
        } else {
          setPaymentStatus(
            "failed",
            "Something went wrong while processing payment."
          );
        }
      } finally {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
          timeoutRef.current = null;
        }

        if (controllerRef.current === controller) {
          controllerRef.current = null;
        }
      }
    },
    [setPaymentStatus]
  );

  const startPayment = useCallback(
    async (data: PaymentFormData) => {
      if (status === "processing") return;

      const transactionId = crypto.randomUUID();

      paymentDataRef.current = data;

      const transaction: Transaction = {
        id: transactionId,
        amount: data.amount,
        currency: data.currency,
        status: "processing",
        timestamp: new Date().toISOString(),
        attempts: 1,
      };

      beginTransaction(transaction);

      await runPayment(
        createPayload(data, transactionId)
      );
    },
    [status, beginTransaction, runPayment]
  );

  const retryPayment = useCallback(async () => {
    if (
      status === "processing" ||
      currentAttempt >= MAX_ATTEMPTS ||
      !currentTransactionId ||
      !paymentDataRef.current
    ) {
      return;
    }

    const data = paymentDataRef.current;

    incrementAttempt();

    updateTransaction(currentTransactionId, {
      status: "processing",
      failureReason: undefined,
      timestamp: new Date().toISOString(),
    });

    await runPayment(
      createPayload(data, currentTransactionId)
    );
  }, [
    status,
    currentAttempt,
    currentTransactionId,
    incrementAttempt,
    updateTransaction,
    runPayment,
  ]);

  return {
    status,
    currentTransactionId,
    currentAttempt,
    maxAttempts: MAX_ATTEMPTS,
    canRetry:
      (status === "failed" || status === "timeout") &&
      currentAttempt < MAX_ATTEMPTS,
    startPayment,
    retryPayment,
  };
};

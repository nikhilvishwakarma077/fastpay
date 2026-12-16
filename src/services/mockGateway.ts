
import type { PaymentPayload, GatewayResult } from "../types/payment";

const PROCESSING_DELAY = 2000;
const TIMEOUT_DELAY = 8000;

const FAILURE_REASONS = [
  "Insufficient funds",
  "Card declined",
  "Payment rejected",
];

const wait = (
  duration: number,
  signal: AbortSignal
): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException("Request aborted", "AbortError"));
      return;
    }

    const timeoutId = setTimeout(() => {
      signal.removeEventListener("abort", handleAbort);
      resolve();
    }, duration);

    const handleAbort = () => {
      clearTimeout(timeoutId);
      signal.removeEventListener("abort", handleAbort);

      reject(new DOMException("Request aborted", "AbortError"));
    };

    signal.addEventListener("abort", handleAbort, { once: true });
  });
};

export const processPayment = async (
  payload: PaymentPayload,
  signal: AbortSignal
): Promise<GatewayResult> => {
  // Payload is intentionally used only for simulation.
  // No real card information is transmitted or stored.
  void payload;

  const outcome = Math.random();

  if (outcome < 0.60) {
    await wait(PROCESSING_DELAY, signal);

    return {
      status: "success",
    };
  }

  if (outcome < 0.85) {
    await wait(PROCESSING_DELAY, signal);

    const failureReason =
      FAILURE_REASONS[
        Math.floor(Math.random() * FAILURE_REASONS.length)
      ];

    return {
      status: "failed",
      failureReason,
    };
  }

  await wait(TIMEOUT_DELAY, signal);

  return {
    status: "success",
  };
};

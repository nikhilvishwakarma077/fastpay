
import type { Currency } from "../types/payment";

export const formatCurrency = (
  amount: number,
  currency: Currency
): string => {
  return new Intl.NumberFormat(
    currency === "INR" ? "en-IN" : "en-US",
    {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }
  ).format(amount);
};

export const formatDate = (date: string): string => {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
};

export const maskCardNumber = (cardNumber: string): string => {
  const digits = cardNumber.replace(/\D/g, "");

  if (!digits) {
    return "•••• •••• •••• ••••";
  }

  return `•••• •••• •••• ${digits.slice(-4)}`;
};

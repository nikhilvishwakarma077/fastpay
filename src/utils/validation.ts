
import { z } from "zod";
import {
  detectCardType,
  isValidCardNumber,
} from "./cardUtils";

const isValidExpiryDate = (value: string): boolean => {
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(value)) {
    return false;
  }

  const [month, year] = value.split("/").map(Number);

  const fullYear = 2000 + year;
  const now = new Date();

  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;

  return (
    fullYear > currentYear ||
    (fullYear === currentYear && month >= currentMonth)
  );
};

export const paymentSchema = z
  .object({
    cardholderName: z
      .string()
      .trim()
      .min(2, "Name must contain at least 2 characters.")
      .max(60, "Name is too long.")
      .regex(
        /^[\p{L}\p{M} .'-]+$/u,
        "Please enter a valid cardholder name."
      ),

    cardNumber: z
      .string()
      .min(1, "Card number is required.")
      .refine(
        isValidCardNumber,
        "Please enter a valid supported card number."
      ),

    expiryDate: z
      .string()
      .refine(
        isValidExpiryDate,
        "Please enter a valid, non-expired expiry date (MM/YY)."
      ),

    cvv: z.string().regex(/^\d{3,4}$/, "Invalid CVV."),

    amount: z
      .number()
      .finite("Enter a valid amount.")
      .positive("Amount must be greater than zero."),

    currency: z.enum(["INR", "USD"]),
  })
  .superRefine((data, ctx) => {
    const cardType = detectCardType(data.cardNumber);

    const expectedLength = cardType === "amex" ? 4 : 3;

    if (data.cvv.length !== expectedLength) {
      ctx.addIssue({
        code: "custom",
        path: ["cvv"],
        message: `CVV must contain ${expectedLength} digits.`,
      });
    }
  });

export type PaymentFormValues = z.infer<typeof paymentSchema>;

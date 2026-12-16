
export type PaymentStatus =
  | "idle"
  | "processing"
  | "success"
  | "failed"
  | "timeout";

export type CardType =
  | "visa"
  | "mastercard"
  | "amex"
  | "unknown";

export type Currency = "INR" | "USD";

export interface PaymentFormData {
  cardholderName: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  amount: number;
  currency: Currency;
}

export interface PaymentPayload {
  transactionId: string;
  cardholderName: string;
  cardNumber: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
  amount: number;
  currency: Currency;
  cardType: CardType;
}

export interface Transaction {
  id: string;
  amount: number;
  currency: Currency;
  status: PaymentStatus;
  timestamp: string;
  attempts: number;
  failureReason?: string;
}

export interface GatewayResult {
  status: "success" | "failed";
  failureReason?: string;
}

export interface PaymentState {
  status: PaymentStatus;
  currentTransactionId: string | null;
  currentAttempt: number;
  transactions: Transaction[];
  failureReason: string | null;
}

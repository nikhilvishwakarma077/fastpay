
import type { CardType } from "../../types/payment";

interface CardPreviewProps {
  cardholderName: string;
  cardNumber: string;
  expiryDate: string;
  cardType: CardType;
}

const cardLabels: Record<CardType, string> = {
  visa: "VISA",
  mastercard: "MASTERCARD",
  amex: "AMERICAN EXPRESS",
  unknown: "CARD",
};

export default function CardPreview({
  cardholderName,
  cardNumber,
  expiryDate,
  cardType,
}: CardPreviewProps) {
  const digits = cardNumber.replace(/\D/g, "");
  const lastFour = digits.slice(-4);

  const maskedNumber = digits
    ? `••••  ••••  ••••  ${lastFour}`
    : "••••  ••••  ••••  ••••";

  return (
    <div className="relative aspect-[1.586/1] w-full overflow-hidden rounded-xl border border-[#34364C] bg-[#202236] p-6 text-white shadow-sm sm:p-7">

      <div className="flex h-full flex-col justify-between">

        {/* Card Header */}
        <div className="flex items-start justify-between">
          <div>
            <p className="text-lg font-bold tracking-tight">
              FastPay
            </p>
            <p className="mt-1 text-[9px] font-medium tracking-[0.2em] text-[#A3A5B5]">
              PAYMENT CARD
            </p>
          </div>

          <span className="text-[11px] font-bold tracking-widest text-[#C4C5D0]">
            {cardLabels[cardType]}
          </span>
        </div>

        {/* Card Chip */}
        <div className="flex items-center">
          <div className="relative h-8 w-11 overflow-hidden rounded-md border border-[#B9A77D]/50 bg-[#B9A77D]">
            <div className="absolute inset-y-0 left-1/3 w-px bg-[#756748]/50" />
            <div className="absolute inset-y-0 right-1/3 w-px bg-[#756748]/50" />
            <div className="absolute inset-x-0 top-1/2 h-px bg-[#756748]/50" />
            <div className="absolute inset-x-1/3 top-1/4 h-1/2 border border-[#756748]/40" />
          </div>
        </div>

        {/* Card Number */}
        <div>
          <p className="mb-2 text-[9px] font-medium uppercase tracking-[0.2em] text-[#A3A5B5]">
            Card number
          </p>

          <p className="whitespace-nowrap text-base font-medium tracking-[0.12em] sm:text-xl">
            {maskedNumber}
          </p>
        </div>

        {/* Cardholder Details */}
        <div className="grid grid-cols-[1fr_auto] items-end gap-4">
          <div className="min-w-0">
            <p className="mb-1.5 text-[9px] uppercase tracking-[0.16em] text-[#A3A5B5]">
              Cardholder
            </p>

            <p className="truncate text-xs font-semibold uppercase tracking-wider sm:text-sm">
              {cardholderName || "YOUR NAME"}
            </p>
          </div>

          <div className="text-right">
            <p className="mb-1.5 text-[9px] uppercase tracking-[0.16em] text-[#A3A5B5]">
              Expires
            </p>

            <p className="text-xs font-semibold tracking-wider sm:text-sm">
              {expiryDate || "MM/YY"}
            </p>
          </div>
        </div>
      </div>

      {/* Matte accent */}
      <div className="absolute bottom-0 left-0 h-[3px] w-full bg-[#5035E9]" />
    </div>
  );
}

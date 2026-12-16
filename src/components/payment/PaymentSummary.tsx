
import type { Currency } from "../../types/payment";
import { formatCurrency } from "../../utils/formatters";

interface PaymentSummaryProps {
  amount: number;
  currency: Currency;
}

export default function PaymentSummary({
  amount,
  currency,
}: PaymentSummaryProps) {
  return (
    <section className="rounded-xl border border-[#E5E7ED] bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-[#171936]">
          Payment summary
        </h3>

        <span className="text-[10px] font-semibold tracking-wider text-[#9296A4]">
          ORDER DETAILS
        </span>
      </div>

      <div className="mt-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-[#85899A]">
            Payment amount
          </span>

          <span className="text-sm font-semibold text-[#171936]">
            {formatCurrency(amount || 0, currency)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-[#85899A]">
            Processing fee
          </span>

          <span className="text-sm font-medium text-[#464B5C]">
            {formatCurrency(0, currency)}
          </span>
        </div>
      </div>

      <div className="my-5 border-t border-[#ECEEF2]" />

      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-bold text-[#171936]">
          Total payable
        </span>

        <span className="text-xl font-bold tracking-tight text-[#5035E9]">
          {formatCurrency(amount || 0, currency)}
        </span>
      </div>

      <div className="mt-6 border-t border-[#ECEEF2] pt-4">
        <p className="text-[11px] font-semibold text-[#464B5C]">
          DEMONSTRATION TRANSACTION
        </p>

        <p className="mt-1.5 text-xs leading-relaxed text-[#9296A4]">
          This payment gateway is running in simulation mode. No actual
          funds will be transferred or charged.
        </p>
      </div>
    </section>
  );
}

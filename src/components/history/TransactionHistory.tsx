
import { useState } from "react";

import { usePaymentStore } from "../../store/paymentStore";
import { formatCurrency, formatDate } from "../../utils/formatters";
import type { PaymentStatus } from "../../types/payment";

const statusStyles: Record<PaymentStatus, string> = {
  idle: "bg-[#F1F2F5] text-[#626779]",
  processing: "bg-[#F0EEFF] text-[#5035E9]",
  success: "bg-[#EDF8F1] text-[#16764F]",
  failed: "bg-[#FFF1F1] text-[#B54747]",
  timeout: "bg-[#FFF7E9] text-[#9A6A22]",
};

export default function TransactionHistory() {
  const transactions = usePaymentStore((state) => state.transactions);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleDetails = (id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <section className="mt-12 overflow-hidden rounded-xl border border-[#E5E7ED] bg-white">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 border-b border-[#ECEEF2] px-5 py-5 sm:flex-row sm:items-center sm:px-7">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-[#171936]">
            Transaction history
          </h2>

          <p className="mt-1 text-xs text-[#9296A4]">
            Review your recent payment activity
          </p>
        </div>

        <span className="w-fit rounded-md border border-[#E5E7ED] px-3 py-1.5 text-xs font-semibold text-[#626779]">
          {transactions.length} transactions
        </span>
      </div>

      {transactions.length === 0 ? (
        <div className="px-5 py-16 text-center">
          <p className="text-sm font-semibold text-[#464B5C]">
            No transactions yet
          </p>

          <p className="mt-2 text-xs text-[#9296A4]">
            Completed payment activity will appear here.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop column headings */}
          <div className="hidden grid-cols-[minmax(0,1.4fr)_minmax(130px,1fr)_minmax(110px,0.8fr)_minmax(170px,auto)] gap-4 border-b border-[#ECEEF2] bg-[#FAFAFC] px-7 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#9296A4] sm:grid">
            <span>Transaction</span>
            <span>Date</span>
            <span>Status</span>
            <span className="text-right">Amount</span>
          </div>

          {/* Scrollable transaction list */}
          <div className="transaction-scroll max-h-[480px] overflow-y-auto overscroll-contain">
            <div className="divide-y divide-[#ECEEF2]">
              {transactions.map((transaction) => {
                const isExpanded = expandedId === transaction.id;

                return (
                  <div key={transaction.id}>
                    {/* Transaction row */}
                    <div className="grid gap-3 px-5 py-5 transition-colors hover:bg-[#FAFAFC] sm:grid-cols-[minmax(0,1.4fr)_minmax(130px,1fr)_minmax(110px,0.8fr)_minmax(170px,auto)] sm:items-center sm:gap-4 sm:px-7">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#171936]">
                          {transaction.id.slice(0, 12)}
                        </p>

                        <p className="mt-1 text-[11px] text-[#9296A4]">
                          Transaction reference
                        </p>
                      </div>

                      <div className="min-w-0">
                        <p className="whitespace-nowrap text-xs font-medium text-[#464B5C]">
                          {formatDate(transaction.timestamp)}
                        </p>

                        <p className="mt-1 text-[11px] text-[#9296A4] sm:hidden">
                          Transaction date
                        </p>
                      </div>

                      <div>
                        <span
                          className={`inline-flex whitespace-nowrap rounded-md px-2.5 py-1 text-[11px] font-semibold capitalize ${statusStyles[transaction.status]}`}
                        >
                          {transaction.status}
                        </span>
                      </div>

                      <div className="flex min-w-0 items-center justify-between gap-3 sm:justify-end">
                        <p className="min-w-0 whitespace-nowrap text-sm font-bold tabular-nums text-[#171936]">
                          {formatCurrency(
                            transaction.amount,
                            transaction.currency
                          )}
                        </p>

                        <button
                          type="button"
                          onClick={() => toggleDetails(transaction.id)}
                          aria-expanded={isExpanded}
                          aria-label={`${isExpanded ? "Hide" : "View"} details for transaction ${transaction.id}`}
                          className="shrink-0 text-xs font-semibold text-[#5035E9] transition-colors hover:text-[#3823BA]"
                        >
                          {isExpanded ? "Hide" : "Details"}
                        </button>
                      </div>
                    </div>

                    {/* Expanded details */}
                    {isExpanded && (
                      <div className="grid gap-5 border-t border-[#ECEEF2] bg-[#FAFAFC] px-5 py-5 sm:grid-cols-2 sm:px-7">
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#9296A4]">
                            Transaction ID
                          </p>

                          <p className="mt-2 break-all text-xs font-medium text-[#464B5C]">
                            {transaction.id}
                          </p>
                        </div>

                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#9296A4]">
                            Total attempts
                          </p>

                          <p className="mt-2 text-xs font-semibold text-[#464B5C]">
                            {transaction.attempts}
                          </p>
                        </div>

                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#9296A4]">
                            Payment status
                          </p>

                          <p className="mt-2 text-xs font-semibold capitalize text-[#464B5C]">
                            {transaction.status}
                          </p>
                        </div>

                        {transaction.failureReason && (
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-[#9296A4]">
                              Failure reason
                            </p>

                            <p className="mt-2 text-xs font-medium text-[#B54747]">
                              {transaction.failureReason}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </section>
  );
}

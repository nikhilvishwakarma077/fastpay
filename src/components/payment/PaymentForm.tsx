
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Button from "../common/Button";
import CardInput from "./CardInput";
import CardPreview from "./CardPreview";
import PaymentSummary from "./PaymentSummary";

import { paymentSchema, type PaymentFormValues } from "../../utils/validation";
import {
    detectCardType,
    formatCardNumber,
} from "../../utils/cardUtils";
import { usePayment } from "../../hooks/usePayment";

export default function PaymentForm() {
    const [notice, setNotice] = useState("");

    const {
        status,
        currentTransactionId,
        currentAttempt,
        maxAttempts,
        canRetry,
        startPayment,
        retryPayment,
    } = usePayment();

    const isProcessing = status === "processing";

    const {
        register,
        control,
        watch,
        handleSubmit,
        formState: { errors, isValid },
    } = useForm<PaymentFormValues>({
        resolver: zodResolver(paymentSchema),
        mode: "onChange",
        defaultValues: {
            cardholderName: "John Doe",
            cardNumber: "4111 1111 1111 1111",
            expiryDate: "12/29",
            cvv: "123",
            amount: 100,
            currency: "INR",
        },
    });

    const values = watch();
    const cardType = detectCardType(values.cardNumber || "");

    const handlePayment = async (data: PaymentFormValues) => {
        setNotice("");
        await startPayment(data);
    };

    const handleRetry = async () => {
        setNotice("");
        await retryPayment();
    };

    const statusConfig = {
        processing: {
            title: "Processing payment",
            description: "Please wait. Do not refresh the page.",
            style: "border-[#DCD7FF] bg-[#F7F5FF] text-[#5035E9]",
        },
        success: {
            title: "Payment successful",
            description: "Your simulated payment was completed successfully.",
            style: "border-[#CBE9D8] bg-[#F2FAF5] text-[#16764F]",
        },
        failed: {
            title: "Payment failed",
            description: "Your payment could not be completed.",
            style: "border-[#F0D1D1] bg-[#FFF6F6] text-[#B54747]",
        },
        timeout: {
            title: "Payment timed out",
            description: "The gateway did not respond within the expected time.",
            style: "border-[#F0DFC1] bg-[#FFFAF1] text-[#9A6A22]",
        },
    };

    return (
        <div className="grid items-start gap-6 lg:grid-cols-[1.3fr_0.85fr] lg:gap-8">
            <form
                id="payment-form"
                onSubmit={handleSubmit(handlePayment)}
                noValidate
                className="min-w-0 rounded-xl border border-[#E5E7ED] bg-white p-5 sm:p-8"
            >
                <div className="mb-8 border-b border-[#ECEEF2] pb-5">
                    <p className="text-[11px] font-bold tracking-[0.14em] text-[#5035E9]">
                        CHECKOUT
                    </p>

                    <h2 className="mt-2 text-xl font-bold tracking-tight text-[#171936]">
                        Payment details
                    </h2>

                    <p className="mt-1.5 text-sm text-[#85899A]">
                        Provide your card information below.
                    </p>
                </div>

                <div className="space-y-5">
                    <div>
                        <CardInput
                            label="Cardholder name"
                            placeholder="John Doe"
                            autoComplete="cc-name"
                            {...register("cardholderName")}
                            error={errors.cardholderName?.message}
                            onChange={(event) => {
                                setNotice("");
                                register("cardholderName").onChange(event);
                            }}
                        />
                    </div>

                    <div>
                        <Controller
                            name="cardNumber"
                            control={control}
                            render={({ field }) => (
                                <CardInput
                                    label="Card number"
                                    placeholder="1234 5678 9012 3456"
                                    inputMode="numeric"
                                    autoComplete="cc-number"
                                    value={field.value}
                                    onChange={(event) => {
                                        setNotice("");
                                        field.onChange(formatCardNumber(event.target.value));
                                    }}
                                    onBlur={field.onBlur}
                                    name={field.name}
                                    ref={field.ref}
                                    error={errors.cardNumber?.message}
                                />
                            )}
                        />

                        {cardType !== "unknown" && (
                            <p className="mt-2 text-xs font-medium text-[#5035E9]">
                                Detected card: <span className="capitalize">{cardType}</span>
                            </p>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Controller
                            name="expiryDate"
                            control={control}
                            render={({ field }) => (
                                <CardInput
                                    label="Expiry date"
                                    placeholder="MM/YY"
                                    inputMode="numeric"
                                    autoComplete="cc-exp"
                                    maxLength={5}
                                    value={field.value}
                                    onChange={(event) => {
                                        setNotice("");

                                        const digits = event.target.value
                                            .replace(/\D/g, "")
                                            .slice(0, 4);

                                        const formatted =
                                            digits.length > 2
                                                ? `${digits.slice(0, 2)}/${digits.slice(2)}`
                                                : digits;

                                        field.onChange(formatted);
                                    }}
                                    onBlur={field.onBlur}
                                    name={field.name}
                                    ref={field.ref}
                                    error={errors.expiryDate?.message}
                                />
                            )}
                        />

                        <Controller
                            name="cvv"
                            control={control}
                            render={({ field }) => (
                                <CardInput
                                    label="CVV"
                                    placeholder={cardType === "amex" ? "1234" : "123"}
                                    type="password"
                                    inputMode="numeric"
                                    autoComplete="cc-csc"
                                    maxLength={cardType === "amex" ? 4 : 3}
                                    value={field.value}
                                    onChange={(event) => {
                                        setNotice("");
                                        field.onChange(event.target.value.replace(/\D/g, ""));
                                    }}
                                    onBlur={field.onBlur}
                                    name={field.name}
                                    ref={field.ref}
                                    error={errors.cvv?.message}
                                />
                            )}
                        />
                    </div>
                </div>

                <div className="my-8 border-t border-[#ECEEF2]" />

                <div>
                    <div className="mb-5">
                        <p className="text-[11px] font-bold tracking-[0.14em] text-[#5035E9]">
                            PAYMENT
                        </p>
                        <h3 className="mt-1.5 text-base font-bold text-[#171936]">
                            Amount details
                        </h3>
                    </div>

                    <div className="grid grid-cols-[1fr_105px] items-start gap-3">
                        <CardInput
                            label="Amount"
                            type="number"
                            min="0.01"
                            step="0.01"
                            placeholder="100.00"
                            {...register("amount", { valueAsNumber: true })}
                            error={errors.amount?.message}
                            onChange={(event) => {
                                setNotice("");
                                register("amount", {
                                    valueAsNumber: true,
                                }).onChange(event);
                            }}
                        />

                        <div className="space-y-2">
                            <label
                                htmlFor="currency"
                                className="block text-sm font-medium text-[#464B5C]"
                            >
                                Currency
                            </label>

                            <select
                                id="currency"
                                {...register("currency")}
                                onChange={(event) => {
                                    setNotice("");
                                    register("currency").onChange(event);
                                }}
                                className="h-[46px] w-full rounded-lg border border-[#DDE0E8] bg-white px-3 text-sm text-[#171936] outline-none transition focus:border-[#5035E9] focus:ring-2 focus:ring-[#5035E9]/10"
                            >
                                <option value="INR">INR</option>
                                <option value="USD">USD</option>
                            </select>
                        </div>
                    </div>
                </div>

                {notice && (
                    <p
                        role="status"
                        className="mt-5 border-l-2 border-[#5035E9] bg-[#F7F5FF] px-4 py-3 text-sm text-[#5035E9]"
                    >
                        {notice}
                    </p>
                )}

                {status !== "idle" && (
                    <div
                        role="status"
                        aria-live="polite"
                        className={`mt-6 rounded-lg border p-4 ${statusConfig[status].style
                            }`}
                    >
                        <div className="flex items-start gap-3">
                            <span
                                className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${status === "processing"
                                        ? "animate-pulse bg-[#5035E9]"
                                        : status === "success"
                                            ? "bg-[#159765]"
                                            : status === "failed"
                                                ? "bg-[#B54747]"
                                                : "bg-[#9A6A22]"
                                    }`}
                            />

                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-bold">
                                    {statusConfig[status].title}
                                </p>

                                <p className="mt-1 text-xs opacity-80">
                                    {statusConfig[status].description}
                                </p>
                            </div>
                        </div>

                        {currentTransactionId && (
                            <p className="mt-4 break-all border-t border-current/10 pt-3 text-xs opacity-75">
                                Transaction ID: {currentTransactionId}
                            </p>
                        )}

                        <p className="mt-2 text-xs opacity-75">
                            Attempt {currentAttempt} of {maxAttempts}
                        </p>

                        {canRetry && (
                            <Button
                                type="button"
                                onClick={handleRetry}
                                className="mt-4"
                            >
                                Retry Payment
                            </Button>
                        )}
                    </div>
                )}

                <div className="mt-7">
                    <Button
                        type="submit"
                        disabled={!isValid || isProcessing || status === "success"}
                        loading={isProcessing}
                        className="w-full"
                    >
                        {isProcessing ? "Processing..." : "Continue to Payment"}
                    </Button>
                </div>

                <p className="mt-4 text-center text-[11px] leading-relaxed text-[#9296A4]">
                    This is a demonstration environment. No real payment will be processed.
                </p>
            </form>

            <aside className="min-w-0 space-y-5 lg:sticky lg:top-8">
                <section>
                    <div className="mb-3">
                        <h2 className="text-sm font-bold text-[#171936]">
                            Card preview
                        </h2>
                        <p className="mt-1 text-xs text-[#9296A4]">
                            Live preview of your card details
                        </p>
                    </div>

                    <CardPreview
                        cardholderName={values.cardholderName || ""}
                        cardNumber={values.cardNumber || ""}
                        expiryDate={values.expiryDate || ""}
                        cardType={cardType}
                    />
                </section>

                <PaymentSummary
                    amount={Number(values.amount) || 0}
                    currency={values.currency || "INR"}
                />
            </aside>
        </div>
    );
}

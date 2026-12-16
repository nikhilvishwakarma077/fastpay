
import type { CardType } from "../types/payment";

export const detectCardType = (cardNumber: string): CardType => {
    const number = cardNumber.replace(/\D/g, "");

    if (/^4/.test(number)) {
        return "visa";
    }

    if (
        /^5[1-5]/.test(number) ||
        /^2(?:2(?:2[1-9]|[3-9]\d)|[3-6]\d{2}|7(?:0\d|1\d|20))/.test(number)
    ) {
        return "mastercard";
    }

    if (/^3[47]/.test(number)) {
        return "amex";
    }

    return "unknown";
};

export const formatCardNumber = (value: string): string => {
    const digits = value.replace(/\D/g, "").slice(0, 19);
    const cardType = detectCardType(digits);

    if (cardType === "amex") {
        return digits.replace(/(\d{4})(\d{1,6})?(\d{1,5})?/, (_, a, b, c) =>
            [a, b, c].filter(Boolean).join(" ")
        );
    }

    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
};

export const validateLuhn = (cardNumber: string): boolean => {
    const digits = cardNumber.replace(/\D/g, "");

    if (!/^\d{13,19}$/.test(digits)) {
        return false;
    }

    let sum = 0;
    let shouldDouble = false;

    for (let i = digits.length - 1; i >= 0; i--) {
        let digit = Number(digits[i]);

        if (shouldDouble) {
            digit *= 2;

            if (digit > 9) {
                digit -= 9;
            }
        }

        sum += digit;
        shouldDouble = !shouldDouble;
    }

    return sum % 10 === 0;
};

export const isValidCardNumber = (cardNumber: string): boolean => {
    const digits = cardNumber.replace(/\D/g, "");
    const cardType = detectCardType(digits);

    if (!validateLuhn(digits)) {
        return false;
    }

    switch (cardType) {
        case "visa":
            return [13, 16, 19].includes(digits.length);

        case "mastercard":
            return digits.length === 16;

        case "amex":
            return digits.length === 15;

        default:
            return false;
    }
};

export const getCardLastFour = (cardNumber: string): string => {
    return cardNumber.replace(/\D/g, "").slice(-4);
};

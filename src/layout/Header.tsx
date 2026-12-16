
export default function Header() {
    const handleGetStarted = () => {
        document.getElementById("payment-form")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    return (
        <header className="sticky top-0 z-50 border-b border-[#E9EAF0] bg-white">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-8 sm:py-4">
                {/* Brand */}
                <button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="flex min-w-0 items-center gap-2 text-left sm:gap-3"
                    aria-label="Scroll to top"
                >
                    <img
                        src="/images/FastPay.png"
                        alt="FastPay"
                        className="h-9 w-auto max-w-[120px] object-contain sm:h-11 sm:max-w-[150px]"
                    />

                    <div className="hidden border-l border-[#E5E7ED] pl-3 sm:block">
                        <p className="text-[10px] font-medium tracking-[0.12em] text-[#85899A]">
                            PAYMENT GATEWAY
                        </p>
                        <p className="mt-0.5 text-[10px] tracking-wide text-[#85899A]">
                            SIMULATOR
                        </p>
                    </div>
                </button>

                {/* CTA */}
                <button
                    type="button"
                    onClick={handleGetStarted}
                    className="shrink-0 rounded-lg bg-[#5035E9] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#4029CC] active:scale-[0.98] sm:px-6 sm:py-3 sm:text-sm"
                >
                    Get Started

                </button>
            </div>
        </header>
    );
}

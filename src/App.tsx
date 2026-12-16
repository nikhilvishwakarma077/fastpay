
import PaymentForm from "./components/payment/PaymentForm";
import TransactionHistory from "./components/history/TransactionHistory";
import Header from "./layout/Header";
import Footer from "./layout/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#EEEFF5] text-[#171936]">
      <Header />

      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <section className="mb-9">
          <p className="text-[11px] font-bold tracking-[0.16em] text-[#5035E9]">
            SECURE CHECKOUT
          </p>

          <div className="mt-3">
            <h2 className="text-3xl font-bold tracking-[-1.2px] text-[#171936] sm:text-[36px]">
              Complete your payment
            </h2>

            <p className="mt-2 text-sm text-[#777C8D]">
              Enter your payment details to complete a simulated transaction.
            </p>
          </div>
        </section>

        <PaymentForm />

        <TransactionHistory />
      </main>

      <Footer />
    </div>
  );
}

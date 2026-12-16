# FastPay – Payment Gateway Simulator

FastPay is a modern payment processing application built with React and TypeScript. It simulates a real-world payment gateway workflow, allowing users to initiate payments, track transaction statuses, handle failed transactions, and retry eligible payments.

The application focuses on reliable transaction handling, input validation, duplicate payment prevention, and a clean, responsive user interface.

## 🚀 Features

- **Payment Processing:** Initiate payments using a simple payment form.
- **Transaction Management:** Track transaction details and payment statuses.
- **Transaction History:** View previous transactions with relevant details.
- **Payment Status Tracking:** Supports successful, failed, and pending transaction states.
- **Retry Mechanism:** Retry eligible failed transactions with a maximum retry limit.
- **Duplicate Prevention:** Prevent duplicate transaction records during payment processing.
- **Form Validation:** Validate user inputs and handle invalid data.
- **Error Handling:** Handle payment failures and unexpected errors gracefully.
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.
- **Modern UI:** Clean fintech-inspired interface with intuitive navigation.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| TypeScript | Type safety and maintainability |
| Vite | Development server and build tooling |
| Tailwind CSS | Styling and responsive design |
| Lucide React | Icons |
| React Hooks | State and component management |
| Local Storage | Client-side transaction persistence |

## 💳 Payment Workflow

1. User enters the required payment details.
2. Application validates the submitted information.
3. A payment transaction is initiated.
4. The transaction receives an appropriate status.
5. Transaction details are stored and displayed in the history.
6. If a payment fails, the user can retry it within the configured retry limit.
7. Duplicate transaction creation is prevented.

## 🔄 Transaction Statuses

| Status | Description |
|---|---|
| Successful | Payment completed successfully. |
| Failed | Payment attempt was unsuccessful. |
| Pending | Payment is awaiting completion. |

## 🔁 Retry Handling

FastPay includes a controlled retry mechanism for failed transactions.

- Only eligible failed transactions can be retried.
- Retry attempts are limited to a configured maximum.
- Retry counts are tracked for each transaction.
- Transactions cannot exceed the maximum retry limit.
- Existing transaction records are updated rather than creating duplicate records for retries.

## ⚙️ Getting Started

### Prerequisites

Make sure you have installed:

- Node.js (v18 or later recommended)
- npm

### Installation

**1. Clone the repository**

```bash
git clone <your-github-repository-url>
```

**2. Navigate to the project directory**

```bash
cd fastpay
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Visit:

```text
http://localhost:5173
```

## 🏗️ Production Build

To create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 🧪 Testing & Verification

The following scenarios should be verified:

- Successful payment processing.
- Failed payment handling.
- Invalid form input validation.
- Retry functionality.
- Maximum retry limit enforcement.
- Duplicate transaction prevention.
- Transaction history accuracy.
- Responsive behavior across screen sizes.
- TypeScript compilation and production build.

## 🔒 Important Note

FastPay is a payment gateway simulation developed for demonstration and assignment purposes.

It does not process actual financial transactions or connect to a live banking/payment provider. No real card payments or money transfers are performed.

## 👨‍💻 Author

**Nikhil Vishwakarma**

Full Stack Developer

- GitHub: https://github.com/nikhilvishwakarma077
- Portfolio: https://nikhil-vishwakarma.vercel.app/

---

⭐ If you find this project interesting, consider giving it a star!
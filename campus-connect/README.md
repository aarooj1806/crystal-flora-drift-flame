# Swiggy Campus Connect

Student-powered last-mile food delivery for residential college campuses.

External Swiggy delivery partners still bring an order to an approved campus gate. A verified student courier may then carry it from that gate to a hostel handover point. Campus Connect does not replace the existing Swiggy partner. Courier participation is voluntary.

This repository is **Phase 1: project setup and application skeleton**. The screens, configuration, and API shell are in place. Ordering, matching, payments, OTP, and rewards do not run yet.

The product rules come from *Swiggy Campus Connect – Product Specification & Prototype Blueprint*. Where that document leaves a value unresolved, this project keeps it unconfigured instead of inventing a policy.

## Technology stack

| Part | Choice |
| --- | --- |
| Frontend | React, Vite, TypeScript, React Router, regular CSS |
| Backend | Node.js, Express, TypeScript |
| API | REST under `/api`, JSON responses |
| Data | No database in this phase. Typed order and state names are reserved for later. |

## Folder structure

```text
campus-connect/
  shared/                 Typed product configuration and order vocabulary
  frontend/
    src/components/       Buttons, cards, alerts, screen wireframes
    src/layouts/          Shared shell and demo role navigation
    src/pages/            Home, not-found, and one file per specified view
    src/content/          Screen catalogue (name, route, purpose, scope)
    src/services/         Frontend API client
    src/styles/           CSS variables and layout
  backend/
    src/routes/           HTTP routes (health only, for now)
    src/middleware/       Unknown-route and error handling
    src/controllers/      Reserved
    src/services/         Reserved
    src/matching/         Reserved. Matching is not implemented.
    src/state-machine/    Reserved. Transitions are not implemented.
    src/database/         Reserved. Nothing is stored.
    src/integrations/     Reserved. No Swiggy, email, payment, or QR calls.
    src/config/           Port and CORS settings
    src/types/            API response types
```

## Prerequisites

- Node.js 22 or a current Node 20+ LTS
- npm

Install dependencies once from this folder:

```bash
npm run install:all
```

That installs the backend and the frontend. You can also install them separately:

```bash
cd backend && npm install
cd ../frontend && npm install
```

## Run the backend

From `campus-connect/backend`:

```bash
npm run dev
```

The API listens on port **3001** (override with `PORT` in a `.env` file copied from `.env.example`).

## Run the frontend

From `campus-connect/frontend`, in a second terminal:

```bash
npm run dev
```

Open the web app at <http://localhost:5173>.

The Vite dev server proxies `/api` to <http://127.0.0.1:3001>, so the page can call the API without a cross-origin error. If the API is stopped, the page still loads and the status pill says **API unavailable**.

## Check the health endpoint

With the backend running:

```bash
curl http://localhost:3001/api/health
```

Expected JSON:

```json
{
  "ok": true,
  "data": {
    "service": "swiggy-campus-connect-api",
    "status": "running",
    "phase": 1
  }
}
```

An unknown API path returns HTTP 404:

```json
{ "ok": false, "error": { "code": "NOT_FOUND", "message": "No API route for GET /api/does-not-exist" } }
```

Unexpected server errors return HTTP 500 with a short message and no stack trace.

You should also see **API connected** in the top bar of the web app. That pill calls `GET /api/health`.

## Where to find the three role areas

The role switcher in the header is a **demo control only**. It is not sign-in, and it does not authorize anyone.

| Role | Entry | Screens |
| --- | --- | --- |
| Customer | <http://localhost:5173/customer/food-selection> | 11 |
| Student Courier | <http://localhost:5173/courier/onboarding> | 13 |
| Admin & Operations | <http://localhost:5173/admin/orders> | 10 |

The overview is <http://localhost:5173/>. An unknown address shows a not-found page. Refreshing a screen URL works in local development.

### Customer routes

1. `/customer/food-selection` — Food Selection & Checkout
2. `/customer/delivery-options` — Delivery Option Selection
3. `/customer/gate-selection` — Gate Selection (Gate Pickup)
4. `/customer/gate-availability` — Gate-Wise Courier Availability
5. `/customer/earn-credits` — Optional Earn-Credits Popup
6. `/customer/email-verification` — Institute Email Verification
7. `/customer/order-tracking` — Order Tracking
8. `/customer/courier-assigned` — Courier Assigned Notification
9. `/customer/fee-payment` — Student Courier Fee Payment
10. `/customer/otp` — OTP Display Screen
11. `/customer/delivery-confirmation` — Delivery Confirmation

### Student courier routes

1. `/courier/onboarding` — Courier Onboarding
2. `/courier/email-verification` — Institute Email Verification
3. `/courier/profile` — Courier Profile
4. `/courier/availability` — Availability Control
5. `/courier/own-order` — Own Order Arrival Status
6. `/courier/opportunities` — Suitable Opportunities Feed
7. `/courier/opportunity` — Opportunity Details
8. `/courier/accepted-order` — Accepted Order Tracking
9. `/courier/qr-handover` — QR Handover Confirmation
10. `/courier/payment-pending` — Payment Pending Status
11. `/courier/otp-verification` — OTP Verification
12. `/courier/delivery-completion` — Delivery Completion
13. `/courier/wallet` — Swiggy Credits Wallet

### Admin routes

1. `/admin/orders` — Active Orders Overview
2. `/admin/gate-orders` — Gate-Wise Order Distribution
3. `/admin/gate-couriers` — Gate-Wise Courier Availability
4. `/admin/matching` — Matching & Acceptance Status
5. `/admin/deadlines` — 70% Deadline Monitoring
6. `/admin/qr-handover` — QR Handover Status
7. `/admin/payments` — Payment Status Monitor
8. `/admin/otp-delivery` — OTP & Delivery Status
9. `/admin/failures` — Failed Deliveries & Complaints
10. `/admin/analytics` — Performance Analytics

## What is a placeholder

Every specified view has its own route, purpose, required fields, inactive actions, and a layout sample. Buttons do not place orders, register couriers, match trips, scan QR codes, take payment, release OTPs, or credit a wallet.

The admin failures view lists all 12 documented edge cases so they stay in the design. Their workflows are not implemented.

Sample dishes on the food screen are layout samples, not a live menu. Gate names (Gate A, Gate B, Gate C) and two residential hostels are illustrative labels from the specification, not a confirmed college.

## Assumptions and unconfigured values

Configured in `shared/product.ts`:

| Setting | Phase 1 value | Status |
| --- | --- | --- |
| Matching threshold | 6 minutes | Configurable prototype default. Must stay between 5 and 7 minutes. |
| Acceptance window | 70% of placed-to-gate duration | Confirmed product rule |
| Max extra deliveries | 1 | Demo placeholder. The specification only gives this as an example. |
| Student courier fee | not set | Unresolved. No currency amount is invented. |
| Courier reward | not set | Unresolved. Not assumed to equal the customer fee. |
| Payment timeout | not set | Unresolved wait after an unpaid gate pickup |
| Customer-unavailable wait | not set | Unresolved |
| Institute email OTP target | under 30 seconds | Prototype assumption |
| Gates and hostels | illustrative labels | Not live campus data |

Other decisions recorded rather than invented:

- Courier counts such as "12 suitable couriers" in the specification are examples. They are not shown as live availability.
- The fee is collected only after QR custody at the gate. OTP stays locked until payment status is Paid.
- If no courier accepts before the 70% deadline, Hostel Delivery becomes Gate Pickup and no courier fee is charged.
- Physical custody, food disposal, and courier compensation when a customer never pays are unresolved. The Payment Timeout state is named, not automated.
- There is no production authentication. The role switcher exists so a demonstration can open all three areas.

## Checks

From `campus-connect`:

```bash
npm run typecheck
```

From `frontend`:

```bash
npm run build
```

## Deliberately deferred

Do not treat these as done:

- Placing a food order and separating Gate Pickup from Hostel Delivery in live state
- Institute email OTP, or any real authentication
- Two-way under 5–7 minute matching and broadcasts
- The running 70% acceptance timer, reachability checks, and Gate Pickup fallback
- QR custody transfer
- Payment processing or payment simulation
- OTP generation, release, and verification
- Swiggy credit transactions
- Exception workflows (rejection, cancellation, unpaid food, wrong OTP, customer unavailable, tampering, missing courier)
- Database migrations or saved orders
- Live Swiggy integration

Later phases should extend `shared/product.ts`, the order types in `shared/order.ts`, and the reserved backend folders instead of scattering new constants through the UI.

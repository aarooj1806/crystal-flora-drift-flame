import { FoodSelectionPage } from "./customer/FoodSelectionPage";
import { DeliveryOptionsPage } from "./customer/DeliveryOptionsPage";
import { GateSelectionPage } from "./customer/GateSelectionPage";
import { GateAvailabilityPage } from "./customer/GateAvailabilityPage";
import { EarnCreditsPage } from "./customer/EarnCreditsPage";
import { EmailVerificationPage } from "./customer/EmailVerificationPage";
import { OrderTrackingPage } from "./customer/OrderTrackingPage";
import { CourierAssignedPage } from "./customer/CourierAssignedPage";
import { FeePaymentPage } from "./customer/FeePaymentPage";
import { OtpPage } from "./customer/OtpPage";
import { DeliveryConfirmationPage } from "./customer/DeliveryConfirmationPage";
import { OnboardingPage } from "./courier/OnboardingPage";
import { EmailVerificationPage as CourierEmailVerificationPage } from "./courier/EmailVerificationPage";
import { ProfilePage } from "./courier/ProfilePage";
import { AvailabilityPage as CourierAvailabilityPage } from "./courier/AvailabilityPage";
import { OwnOrderPage } from "./courier/OwnOrderPage";
import { OpportunitiesPage } from "./courier/OpportunitiesPage";
import { OpportunityPage } from "./courier/OpportunityPage";
import { AcceptedOrderPage } from "./courier/AcceptedOrderPage";
import { QrHandoverPage } from "./courier/QrHandoverPage";
import { PaymentPendingPage } from "./courier/PaymentPendingPage";
import { OtpVerificationPage } from "./courier/OtpVerificationPage";
import { DeliveryCompletionPage } from "./courier/DeliveryCompletionPage";
import { WalletPage } from "./courier/WalletPage";
import { OrdersPage } from "./admin/OrdersPage";
import { GateOrdersPage } from "./admin/GateOrdersPage";
import { GateCouriersPage } from "./admin/GateCouriersPage";
import { MatchingPage } from "./admin/MatchingPage";
import { DeadlinesPage } from "./admin/DeadlinesPage";
import { QrHandoverPage as AdminQrHandoverPage } from "./admin/QrHandoverPage";
import { PaymentsPage } from "./admin/PaymentsPage";
import { OtpDeliveryPage } from "./admin/OtpDeliveryPage";
import { FailuresPage } from "./admin/FailuresPage";
import { AnalyticsPage } from "./admin/AnalyticsPage";
import type { ComponentType } from "react";

export const pageByPath: Record<string, ComponentType> = {
  "/customer/food-selection": FoodSelectionPage,
  "/customer/delivery-options": DeliveryOptionsPage,
  "/customer/gate-selection": GateSelectionPage,
  "/customer/gate-availability": GateAvailabilityPage,
  "/customer/earn-credits": EarnCreditsPage,
  "/customer/email-verification": EmailVerificationPage,
  "/customer/order-tracking": OrderTrackingPage,
  "/customer/courier-assigned": CourierAssignedPage,
  "/customer/fee-payment": FeePaymentPage,
  "/customer/otp": OtpPage,
  "/customer/delivery-confirmation": DeliveryConfirmationPage,
  "/courier/onboarding": OnboardingPage,
  "/courier/email-verification": CourierEmailVerificationPage,
  "/courier/profile": ProfilePage,
  "/courier/availability": CourierAvailabilityPage,
  "/courier/own-order": OwnOrderPage,
  "/courier/opportunities": OpportunitiesPage,
  "/courier/opportunity": OpportunityPage,
  "/courier/accepted-order": AcceptedOrderPage,
  "/courier/qr-handover": QrHandoverPage,
  "/courier/payment-pending": PaymentPendingPage,
  "/courier/otp-verification": OtpVerificationPage,
  "/courier/delivery-completion": DeliveryCompletionPage,
  "/courier/wallet": WalletPage,
  "/admin/orders": OrdersPage,
  "/admin/gate-orders": GateOrdersPage,
  "/admin/gate-couriers": GateCouriersPage,
  "/admin/matching": MatchingPage,
  "/admin/deadlines": DeadlinesPage,
  "/admin/qr-handover": AdminQrHandoverPage,
  "/admin/payments": PaymentsPage,
  "/admin/otp-delivery": OtpDeliveryPage,
  "/admin/failures": FailuresPage,
  "/admin/analytics": AnalyticsPage,
};

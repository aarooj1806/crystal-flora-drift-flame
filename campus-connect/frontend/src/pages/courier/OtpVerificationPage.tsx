import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("courier-otp-verification");

export function OtpVerificationPage() {
  return <ScreenView screen={screen} />;
}

import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("customer-otp");

export function OtpPage() {
  return <ScreenView screen={screen} />;
}

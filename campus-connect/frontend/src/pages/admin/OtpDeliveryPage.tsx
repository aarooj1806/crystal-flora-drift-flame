import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("admin-otp-delivery");

export function OtpDeliveryPage() {
  return <ScreenView screen={screen} />;
}

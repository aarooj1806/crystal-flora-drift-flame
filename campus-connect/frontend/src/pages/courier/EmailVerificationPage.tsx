import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("courier-email-verification");

export function EmailVerificationPage() {
  return <ScreenView screen={screen} />;
}

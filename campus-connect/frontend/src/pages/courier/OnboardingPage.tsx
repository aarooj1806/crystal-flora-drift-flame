import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("courier-onboarding");

export function OnboardingPage() {
  return <ScreenView screen={screen} />;
}

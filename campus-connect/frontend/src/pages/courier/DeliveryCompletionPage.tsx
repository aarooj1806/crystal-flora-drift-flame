import { ScreenView } from "../../components/ScreenView";
import { getScreen } from "../../content/screens";

const screen = getScreen("courier-delivery-completion");

export function DeliveryCompletionPage() {
  return <ScreenView screen={screen} />;
}

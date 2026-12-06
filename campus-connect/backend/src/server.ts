import { isMatchingThresholdValid, productConfig } from "../../shared/product";
import { app } from "./app";
import { env } from "./config/env";

if (!isMatchingThresholdValid(productConfig.matchingThresholdMinutes)) {
  throw new Error("matchingThresholdMinutes must stay between 5 and 7 minutes");
}

app.listen(env.port, "0.0.0.0", () => {
  console.log(`Campus Connect API listening on port ${env.port}`);
});

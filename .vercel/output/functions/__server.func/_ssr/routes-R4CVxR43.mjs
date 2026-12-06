import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as screensForRole, o as PageHeader } from "./router-Bo1IXMIw.mjs";
import { n as productConfig, t as formatConfiguredNumber } from "./product-BigN3blW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-R4CVxR43.js
var import_jsx_runtime = require_jsx_runtime();
function HomePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "stack",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				kicker: "Swiggy Campus Connect",
				title: "Gate to hostel, carried by students.",
				description: "External Swiggy partners still deliver to an approved campus gate. Verified student couriers only walk the last stage, from that gate to a hostel handover point. Participation is voluntary."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "card home-principles",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Two stages, two choices" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Stage 1" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Restaurant to campus gate, by the existing Swiggy delivery partner." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Stage 2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Campus gate to hostel, by a verified student courier, only for Hostel Delivery." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Gate Pickup" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "The customer collects their own order. No student courier fee. This is also the fallback when nobody accepts in time." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Matching" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"Same gate, and the customer order arrives under ",
						productConfig.matchingThresholdMinutes,
						" minutes after the courier's own order. Hostel matching closes at ",
						Math.round(productConfig.acceptanceWindowRatio * 100),
						"% of the placed-to-gate duration."
					] })] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "role-grid",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "card role-card",
						href: "/customer/food-selection",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Customer" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [screensForRole("customer").length, " screens, from food selection through OTP and confirmation."] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "card role-card",
						href: "/courier/onboarding",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Student Courier" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [screensForRole("courier").length, " screens, from voluntary onboarding through the credit wallet."] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "card role-card",
						href: "/admin/orders",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Admin & Operations" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [screensForRole("admin").length, " panels for matching, the 70% cutoff, custody, and complaints."] })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Configuration held for later phases" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "kv",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Matching threshold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [productConfig.matchingThresholdMinutes, " minutes · configurable, must stay within 5–7"] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "kv",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Acceptance window" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "70% · confirmed rule" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "kv",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Extra delivery capacity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatConfiguredNumber(productConfig.maxActiveExtraDeliveries, "extra order") })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "kv",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Student courier fee" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatConfiguredNumber(productConfig.studentCourierFee, "") })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "kv",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Courier reward" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatConfiguredNumber(productConfig.studentCourierRewardCredits, "") })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "kv",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Payment timeout" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatConfiguredNumber(productConfig.paymentTimeoutMinutes, "minutes") })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "kv",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Customer-unavailable wait" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatConfiguredNumber(productConfig.customerUnavailableWaitMinutes, "minutes") })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "fine",
						children: "Gate and hostel names in the app are illustrative labels from the specification, not a confirmed college. The role switcher is a demo control, not sign-in."
					})
				]
			})
		]
	});
}
var SplitComponent = HomePage;
//#endregion
export { SplitComponent as component };

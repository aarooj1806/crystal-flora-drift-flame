import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as EmptyState, c as ROLE_LABEL, i as Card, n as Alert, o as PageHeader, r as Button, s as TextField, u as screenIndexLabel } from "./router-Bo1IXMIw.mjs";
import { n as productConfig, t as formatConfiguredNumber } from "./product-BigN3blW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ScreenView-B0TMJ7h4.js
var import_jsx_runtime = require_jsx_runtime();
var EDGE_CASES = [
	{
		id: "no-courier-70",
		title: "No courier accepts within 70%",
		behaviour: "Close the hostel request, convert to Gate Pickup fallback, notify the customer, and do not charge the courier fee."
	},
	{
		id: "courier-rejects",
		title: "Courier rejects opportunity",
		behaviour: "Remove it from that courier's feed and offer it to the next eligible courier while the window is open."
	},
	{
		id: "courier-cancels",
		title: "Courier accepts then cancels",
		behaviour: "Re-open matching if time remains before the 70% cutoff; otherwise fallback or support."
	},
	{
		id: "never-pays",
		title: "Customer never pays after gate pickup",
		behaviour: "Keep the OTP locked, retain courier custody, and move to Payment Timeout. Wait, disposal, and compensation are unresolved."
	},
	{
		id: "wrong-otp",
		title: "Wrong OTP entered",
		behaviour: "Block completion, keep Paid / OTP Released, and do not hand over the food."
	},
	{
		id: "customer-unavailable",
		title: "Customer unavailable at hostel",
		behaviour: "Courier retains custody, starts a countdown, and opens the Customer Unavailable support workflow."
	},
	{
		id: "tampering",
		title: "Food tampering or damage",
		behaviour: "Log QR custody timestamps and route the complaint to Swiggy Support. QR does not prove the food was never tampered with."
	},
	{
		id: "courier-disappears",
		title: "Courier takes food and disappears",
		behaviour: "Flag the institute-verified identity and QR timestamp, then escalate to Swiggy Support and campus authorities."
	},
	{
		id: "availability-changes",
		title: "Courier availability changes",
		behaviour: "When a courier goes offline or accepts an incompatible order, decrement suitable-courier counts immediately."
	},
	{
		id: "eta-changes",
		title: "Swiggy rider ETA changes",
		behaviour: "Recalculate gate arrival, the 70% deadline, and the under 5–7 minute compatibility."
	},
	{
		id: "capacity",
		title: "Insufficient courier capacity",
		behaviour: "Hide further offers once the courier is at the configured active-order limit."
	},
	{
		id: "access",
		title: "Gate or hostel access restrictions",
		behaviour: "Only approved perimeter gates and designated hostel handover zones can be selected."
	}
];
var feeLabel = formatConfiguredNumber(productConfig.studentCourierFee, "currency units");
var rewardLabel = formatConfiguredNumber(productConfig.studentCourierRewardCredits, "credits");
function ScreenWireframe({ screen }) {
	switch (screen.id) {
		case "customer-food-selection": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Sample basket",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "fine",
					children: "Layout sample only. This is not a live Swiggy menu and nothing is added to an order."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "sample-list",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Masala dosa" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "muted",
							children: "Sample item"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Veg thali" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "muted",
							children: "Sample item"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Filter coffee" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "muted",
							children: "Sample item"
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Item total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Not calculated" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Prep estimate" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Waiting for a real order" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Campus" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Illustrative campus" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "action-row",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: true,
						children: "Proceed to Delivery Options"
					})
				})
			]
		});
		case "customer-delivery-options": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "split",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				title: "Gate Pickup",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Walk to an approved gate and collect the order from the Swiggy delivery partner." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "fine",
						children: "No student courier fee."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						disabled: true,
						children: "Select Gate Pickup"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				title: "Hostel Delivery",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A verified student courier carries the order from that gate to a hostel handover point." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "fine",
						children: "Paid convenience, only if someone accepts inside the 70% window."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						disabled: true,
						children: "Select Hostel Delivery"
					})
				]
			})]
		});
		case "customer-gate-selection": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Approved gates",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "fine",
					children: "Names are illustrative examples from the specification, not a partner campus."
				}),
				productConfig.gates.map((gate) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "radio",
							name: "gate",
							disabled: true
						}),
						" ",
						gate.label
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "muted",
						children: "Walking distance not configured"
					})]
				}, gate.id)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Expected rider arrival" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Not simulated" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					disabled: true,
					children: "Confirm Gate & Place Order"
				})
			]
		});
		case "customer-gate-availability": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Hostel and gate",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					label: "Destination hostel",
					placeholder: "Select an illustrative hostel"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "table-wrap",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Campus gate" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Suitable couriers" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Outlook" })
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: productConfig.gates.map((gate) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: gate.label }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "Not live" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "Count requires Direction B matching" })
					] }, gate.id)) })] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Student courier fee" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: feeLabel })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
					tone: "warning",
					title: "Before you confirm",
					children: "Courier availability is estimated based on current order schedules and is not guaranteed until accepted. If no courier accepts before the 70% deadline, this becomes Gate Pickup and no courier fee is charged."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "action-row",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: true,
						children: "Confirm Hostel Delivery"
					})
				})
			]
		});
		case "customer-earn-credits": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "quote",
			children: "Want to earn Swiggy credits by delivering an order to someone whose hostel comes along your way back to your hostel?"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "action-row spaced",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				disabled: true,
				children: "YES – I want to earn Swiggy credits"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "secondary",
				disabled: true,
				children: "NO – I'll just collect my order"
			})]
		})] });
		case "customer-email-verification": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Checkout verification",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					label: "Official institute email",
					type: "email",
					placeholder: "name@institute.edu"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "6-digit OTP" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "otp-boxes",
						"aria-hidden": "true",
						children: Array.from({ length: 6 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							disabled: true,
							value: "",
							"aria-label": `OTP digit ${index + 1}`
						}, index))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Target countdown" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Under 30 seconds" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "action-row",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: true,
							children: "Send OTP"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "secondary",
							disabled: true,
							children: "Verify & Activate Courier Profile"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "secondary",
							disabled: true,
							children: "Resend"
						})
					]
				})
			]
		});
		case "customer-order-tracking": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Status",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "stepper",
					"aria-label": "Order status",
					children: [
						"Placed",
						"Preparing",
						"Rider En Route",
						"Matching / At Gate"
					].map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "step",
						children: step
					}, step))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "70% matching countdown" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Starts only for Hostel Delivery" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "No fallback banner. There is no active order to convert to Gate Pickup." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "action-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						disabled: true,
						children: "View Order Details"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						disabled: true,
						children: "Contact Support"
					})]
				})
			]
		});
		case "customer-courier-assigned": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Match confirmation",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Courier" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "First name not assigned" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Badge" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "badge-muted badge",
						children: "Verified student — pending"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hostel arrival window" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Not estimated" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					disabled: true,
					children: "Track Delivery"
				})
			]
		});
		case "customer-fee-payment": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Pay after gate pickup",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Student courier fee" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: feeLabel })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					label: "Payment method",
					placeholder: "Not connected"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
					tone: "info",
					title: "OTP stays locked",
					children: "The 4-digit Delivery OTP is released on this screen only after payment succeeds."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "action-row",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: true,
						children: "Pay Student Courier Fee"
					})
				})
			]
		});
		case "customer-otp": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Delivery OTP",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "otp-lock",
					"aria-label": "OTP hidden",
					children: "••••"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
					tone: "warning",
					title: "Locked",
					children: "A code appears here only when payment status is Paid. Share it only at the physical handover."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "action-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						disabled: true,
						children: "Copy OTP"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						disabled: true,
						children: "Report Issue"
					})]
				})
			]
		});
		case "customer-delivery-confirmation": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Nothing delivered yet",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Delivered at" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "—" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Food order" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "No summary" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Courier fee paid" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: feeLabel })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Rate experience" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "action-row",
						"aria-label": "Rating, inactive",
						children: [
							"1",
							"2",
							"3",
							"4",
							"5"
						].map((score) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "secondary",
							disabled: true,
							children: score
						}, score))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					disabled: true,
					children: "Done"
				})
			]
		});
		case "courier-onboarding": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "The voluntary role",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
					className: "spec-list",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Collect the sealed order from the Swiggy partner at the campus gate." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Walk it to the customer's designated hostel handover point." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Hand it over only after the Delivery OTP is released, then receive Swiggy credits." })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "fine",
					children: "You can refuse every task. Registration is optional."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "action-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: true,
						children: "Start Verification"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						disabled: true,
						children: "Cancel"
					})]
				})
			]
		});
		case "courier-email-verification": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Courier verification",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					label: "Institute email",
					type: "email",
					placeholder: "name@institute.edu"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					label: "OTP code",
					placeholder: "6 digits"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Confirmation target" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Under 30 seconds" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					disabled: true,
					children: "Verify Email"
				})
			]
		});
		case "courier-profile": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Profile",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Badge" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "badge",
						children: "Not verified"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Institute email" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Not on file" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					label: "Default home hostel",
					placeholder: "Optional preference"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Completed deliveries" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "0" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "action-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						disabled: true,
						children: "Update Home Hostel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: true,
						children: "Save Profile"
					})]
				})
			]
		});
		case "courier-availability": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Availability",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "toggle",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Offline" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "fine",
						children: "Go Online is inactive. Offline couriers are excluded from gate counts."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "switch",
						type: "button",
						disabled: true,
						"aria-label": "Go online or offline",
						"aria-pressed": "false"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Carrying capacity" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatConfiguredNumber(productConfig.maxActiveExtraDeliveries, "extra order") })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Active Gate Pickup order" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "None" })]
				})
			]
		});
		case "courier-own-order": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Your gate arrival",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Own order ID" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "—" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Selected gate" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Not selected" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "T_courier_gate" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Not scheduled" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					disabled: true,
					children: "View Eligible Matching Orders"
				})
			]
		});
		case "courier-opportunities": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Orders after yours",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(EmptyState, { children: [
				"No opportunities. A later phase lists Hostel Delivery orders at the same gate arriving under ",
				productConfig.matchingThresholdMinutes,
				" minutes after your own order, whatever the destination hostel."
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "secondary",
				disabled: true,
				children: "Inspect Opportunity"
			})]
		});
		case "courier-opportunity": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Decide freely",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Gate" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Same gate required" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Customer arrival" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Not scheduled" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Time gap" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
						"Must be 0 up to under ",
						productConfig.matchingThresholdMinutes,
						" min"
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Destination hostel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Shown so you can judge the walk" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Estimated reward" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rewardLabel })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "action-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: true,
						children: "Accept Delivery"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						disabled: true,
						children: "Reject"
					})]
				})
			]
		});
		case "courier-accepted-order": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Two timelines",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "split",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Your order" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "muted",
					children: "Collect your own food first. No active Gate Pickup order."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Assigned hostel order" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "muted",
					children: "Swiggy rider gate ETA will show here after assignment."
				})] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "action-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					disabled: true,
					children: "Open QR Scanner at Gate"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					disabled: true,
					children: "Cancel Assignment"
				})]
			})]
		});
		case "courier-qr-handover": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Custody scan",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "card viewfinder",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Simulated viewfinder — camera not connected" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "fine",
					children: "Confirming a scan will later record SCANNED_AT_GATE. It does not run now."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					disabled: true,
					children: "Confirm QR Handover"
				})
			]
		});
		case "courier-payment-pending": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Walking to the hostel",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Alert, {
				tone: "danger",
				title: "Do not hand over food until OTP is unlocked.",
				children: "Payment is still pending. If the customer never pays, the order moves to Payment Timeout and support is alerted. The wait limit is not configured."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "action-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					disabled: true,
					children: "Refresh Payment Status"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					disabled: true,
					children: "Report Payment Delay"
				})]
			})]
		});
		case "courier-otp-verification": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Hostel handover",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "muted",
					children: "Keypad stays locked until payment status is Paid."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "keypad",
					"aria-hidden": "true",
					children: [
						"1",
						"2",
						"3",
						"4",
						"5",
						"6",
						"7",
						"8",
						"9"
					].map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: true,
						children: key
					}, key))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "action-row",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: true,
						children: "Verify OTP & Complete Handover"
					})
				})
			]
		});
		case "courier-delivery-completion": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Handover",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Confirmed at" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "—" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Credits earned" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rewardLabel })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Wallet balance" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Not available" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					disabled: true,
					children: "Return to Dashboard"
				})
			]
		});
		case "courier-wallet": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Credits",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "kv",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Accumulated Swiggy credits" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rewardLabel })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "No transactions. Pending and credited rewards will be listed by order ID after a verified handover." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					disabled: true,
					children: "View History"
				})
			]
		});
		case "admin-orders": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataCard, {
			title: "Orders",
			columns: [
				"Order",
				"Preference",
				"Gate",
				"State"
			],
			empty: "No campus orders yet. Persistence starts in a later phase.",
			actions: ["Filter by status/gate", "Inspect order log"]
		});
		case "admin-gate-orders": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			title: "Gates",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "table-wrap",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Gate" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Incoming riders" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Pending student pickups" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Operational" })
				] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: productConfig.gates.map((gate) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: gate.label }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "0" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: "0" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						disabled: true,
						children: "Toggle status"
					}) })
				] }, gate.id)) })] })
			})
		});
		case "admin-gate-couriers": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataCard, {
			title: "Courier counts",
			columns: [
				"Gate",
				"Registered",
				"Online",
				"Eligible under 5–7 min"
			],
			empty: "No couriers are registered. Eligible means Direction B, not every online student.",
			actions: ["Inspect courier eligibility breakdown"]
		});
		case "admin-matching": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataCard, {
			title: "Trace",
			columns: [
				"Opportunity",
				"Courier",
				"Decision",
				"Time gap",
				"Same gate"
			],
			empty: "No broadcasts, acceptances, or rejections.",
			actions: ["View matching trace logs"]
		});
		case "admin-deadlines": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Acceptance window",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Deadline = order placed + 0.70 × (expected gate arrival − order placed)." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "fine",
					children: "Specification example only: placed 1:00 PM, gate arrival 1:30 PM, matching closes 1:21 PM, nine minutes kept for handover preparation."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: "No countdown is running." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "action-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						disabled: true,
						children: "Simulate ETA shift"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						disabled: true,
						children: "Trigger timeout"
					})]
				})
			]
		});
		case "admin-qr-handover": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataCard, {
			title: "Custody log",
			columns: [
				"Order",
				"Gate",
				"Courier",
				"Scanned at",
				"Status"
			],
			empty: "No QR custody transfers.",
			actions: ["Audit custody timestamps"]
		});
		case "admin-payments": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataCard, {
			title: "Payments after scan",
			columns: [
				"Order",
				"Fee",
				"Status",
				"Escalation"
			],
			empty: "Statuses reserved: Payment Pending, Paid, Payment Timeout. None are active.",
			actions: ["Trigger support escalation on timeout"]
		});
		case "admin-otp-delivery": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataCard, {
			title: "OTP log",
			columns: [
				"Order",
				"OTP status",
				"Failed attempts",
				"Handover"
			],
			empty: "OTP generation is blocked until payment. No events exist.",
			actions: ["Inspect OTP verification logs"]
		});
		case "admin-failures": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Exception inventory",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "spec-list",
				children: EDGE_CASES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [item.title, "."] }),
					" ",
					item.behaviour
				] }, item.id))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "action-row",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					disabled: true,
					children: "Assign support resolution status"
				})
			})]
		});
		case "admin-analytics": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Pilot metrics",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "metric-grid",
					children: [
						"70% acceptance rate",
						"Gate Pickup conversion",
						"Gate-to-hostel minutes",
						"Payment completion",
						"Organic courier conversion",
						"Assignment completion"
					].map((metric) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "metric",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "—" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: metric })]
					}, metric))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "fine",
					children: "Happy path reserved for later: Placed, Preparing, Rider En Route, Matching, Courier Accepted, At Gate, QR Handover Complete, Courier En Route to Hostel, Payment Pending, Paid / OTP Released, Delivered."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					disabled: true,
					children: "Export prototype metrics"
				})
			]
		});
		default: return null;
	}
}
function DataCard({ title, columns, empty, actions }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		title,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "table-wrap",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: columns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: column }, column)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
				colSpan: columns.length,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { children: empty })
			}) }) })] })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "action-row",
			children: actions.map((action) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "secondary",
				disabled: true,
				children: action
			}, action))
		})]
	});
}
function ScreenView({ screen }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "stack",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				kicker: `${ROLE_LABEL[screen.role]} · ${screenIndexLabel(screen)}`,
				title: screen.title,
				description: screen.purpose
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "alert",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Phase 1 placeholder" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "This route is part of the application skeleton. The controls in the layout are inactive. No order, match, payment, OTP, or reward is processed." })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenWireframe, { screen }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: "card spec",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: "Specification for this view" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "split",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						title: "Required information",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "spec-list",
							children: screen.fields.map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: field }, field))
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						title: "Specified actions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "action-row",
							children: screen.actions.map((action) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								disabled: true,
								children: action
							}, action))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "fine",
							children: "Inactive until a later phase implements this workflow."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						title: "Planned scope",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: screen.scope }), screen.constraint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "fine",
							children: screen.constraint
						}) : null]
					})] })]
				})]
			})
		]
	});
}
//#endregion
export { ScreenView as t };

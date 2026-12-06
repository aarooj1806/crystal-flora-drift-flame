import { i as __toESM } from "../_runtime.mjs";
import { _ as lazyRouteComponent, b as useRouter, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, q as require_react, v as createFileRoute, x as require_jsx_runtime, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-Bo1IXMIw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var ROLE_LABEL = {
	customer: "Customer",
	courier: "Student Courier",
	admin: "Admin & Operations"
};
var screens = [
	{
		id: "customer-food-selection",
		role: "customer",
		title: "Food Selection & Checkout",
		path: "/customer/food-selection",
		purpose: "Starting point for a student on campus. Shows the restaurant basket, item total, preparation estimate, and that the order is being placed on a supported campus.",
		fields: [
			"Restaurant items",
			"Item total",
			"Restaurant prep status estimate",
			"Campus location indicator"
		],
		actions: ["Proceed to Delivery Options"],
		scope: "Later phases will connect a real menu and cart. Phase 1 only reserves the screen, the fields, and the hand-off into delivery-option selection."
	},
	{
		id: "customer-delivery-options",
		role: "customer",
		title: "Delivery Option Selection",
		path: "/customer/delivery-options",
		purpose: "The customer chooses Gate Pickup or Hostel Delivery. These two flows must stay separate in UI state and in later order logic.",
		fields: ["Gate Pickup: self-collection at a campus gate, no student courier fee", "Hostel Delivery: paid gate-to-hostel convenience, only if a student courier matches"],
		actions: ["Select Gate Pickup", "Select Hostel Delivery"],
		scope: "Selection will set delivery_preference to GATE_PICKUP or HOSTEL_DELIVERY. Phase 1 does not create an order or change that state.",
		constraint: "Campus Connect does not replace the Swiggy delivery partner. Stage 1 is still restaurant to campus gate."
	},
	{
		id: "customer-gate-selection",
		role: "customer",
		title: "Gate Selection (Gate Pickup)",
		path: "/customer/gate-selection",
		purpose: "Gate Pickup checkout. The customer picks an approved campus gate and sees walking context plus the expected Swiggy rider arrival.",
		fields: [
			"Approved campus gates",
			"Walking distance from campus centre",
			"Expected Swiggy rider gate arrival time"
		],
		actions: ["Confirm Gate & Place Order"],
		scope: "Later this confirmation places the food order and, for an unregistered student, opens the optional earn-credits prompt. It does not place an order now."
	},
	{
		id: "customer-gate-availability",
		role: "customer",
		title: "Gate-Wise Courier Availability",
		path: "/customer/gate-availability",
		purpose: "Hostel Delivery checkout. The customer picks a destination hostel and a gate using suitable-courier counts from the under 5–7 minute BEFORE rule.",
		fields: [
			"Destination hostel selector",
			"Suitable couriers per approved gate (own order under 5–7 minutes before the customer)",
			"Additional student courier fee",
			"Fallback disclosure"
		],
		actions: ["Confirm Hostel Delivery"],
		scope: "Counts must later include only verified, online couriers with capacity and an eligible Gate Pickup order. Illustrative counts from the specification are not live data and are not shown as availability.",
		constraint: "Courier availability is estimated based on current order schedules and is not guaranteed until accepted. If nobody accepts inside the 70% window, the order becomes Gate Pickup and no courier fee is charged."
	},
	{
		id: "customer-earn-credits",
		role: "customer",
		title: "Optional Earn-Credits Popup",
		path: "/customer/earn-credits",
		purpose: "Shown only when an unregistered student selects Gate Pickup. Courier registration is voluntary.",
		fields: ["Prompt: \"Want to earn Swiggy credits by delivering an order to someone whose hostel comes along your way back to your hostel?\""],
		actions: ["YES – I want to earn Swiggy credits", "NO – I'll just collect my order"],
		scope: "YES will later open institute email verification. NO closes the prompt and continues standard Gate Pickup without creating a courier profile.",
		constraint: "No student is forced to register or to accept a delivery."
	},
	{
		id: "customer-email-verification",
		role: "customer",
		title: "Institute Email Verification",
		path: "/customer/email-verification",
		purpose: "Fast-track courier onboarding during Gate Pickup checkout. The prototype target is under 30 seconds so food checkout is not delayed.",
		fields: [
			"Official institute email",
			"6-digit OTP entry",
			"30-second countdown indicator",
			"Resend link"
		],
		actions: ["Send OTP", "Verify & Activate Courier Profile"],
		scope: "Phase 1 does not send email or verify an OTP. A later phase activates the Student Courier Profile only after a successful check.",
		constraint: "Institute email OTP is a prototype onboarding mechanism. A live rollout may still need student ID checks, safety agreements, and college permission."
	},
	{
		id: "customer-order-tracking",
		role: "customer",
		title: "Order Tracking",
		path: "/customer/order-tracking",
		purpose: "Live status for either delivery mode, including the Hostel Delivery matching countdown and a banner if the order falls back to Gate Pickup.",
		fields: [
			"Status: Placed → Preparing → Rider En Route → Matching / At Gate",
			"70% matching countdown for Hostel Delivery",
			"Gate Pickup fallback banner when matching expires"
		],
		actions: ["View Order Details", "Contact Support"],
		scope: "The status machine and the 70% timer are specified but not running. Swiggy remains the customer-facing support contact."
	},
	{
		id: "customer-courier-assigned",
		role: "customer",
		title: "Courier Assigned Notification",
		path: "/customer/courier-assigned",
		purpose: "Confirms that a verified student courier accepted the Hostel Delivery request inside the 70% window.",
		fields: [
			"Verified student courier match",
			"Courier first name and verified badge",
			"Expected hostel arrival window"
		],
		actions: ["Track Delivery"],
		scope: "Assignment, reachability checks, and notifications are deferred. This screen only reserves the confirmation content."
	},
	{
		id: "customer-fee-payment",
		role: "customer",
		title: "Student Courier Fee Payment",
		path: "/customer/fee-payment",
		purpose: "Shown after the student courier scans the gate QR and takes custody. The customer pays the courier fee here. The Delivery OTP must not appear before payment succeeds.",
		fields: [
			"Itemized student courier fee",
			"Payment method selector",
			"Notice that the OTP unlocks immediately after payment"
		],
		actions: ["Pay Student Courier Fee"],
		scope: "No payment is collected or simulated. The fee amount is an unresolved configuration value.",
		constraint: "The fee is collected only after gate pickup. A Gate Pickup fallback never charges it, so no refund flow is required for an unmatched order."
	},
	{
		id: "customer-otp",
		role: "customer",
		title: "OTP Display Screen",
		path: "/customer/otp",
		purpose: "Shows the 4-digit Delivery OTP only when payment status is Paid. The customer shares it at the physical hostel handover.",
		fields: [
			"Large 4-digit Delivery OTP",
			"Visible only after payment status = Paid",
			"Instruction to share the OTP only at physical handover"
		],
		actions: ["Copy OTP", "Report Issue"],
		scope: "OTP generation and release are deferred. Phase 1 keeps the code hidden and explains the lock.",
		constraint: "The Delivery OTP is never generated or shown before the student courier fee is paid."
	},
	{
		id: "customer-delivery-confirmation",
		role: "customer",
		title: "Delivery Confirmation",
		path: "/customer/delivery-confirmation",
		purpose: "Closes the customer journey after a verified hostel handover or a completed gate collection.",
		fields: [
			"Delivered timestamp",
			"Food order summary",
			"Student courier fee paid, when Hostel Delivery completed",
			"Delivery feedback rating"
		],
		actions: ["Rate Experience", "Done"],
		scope: "Ratings are not stored. There is no delivered order in Phase 1."
	},
	{
		id: "courier-onboarding",
		role: "courier",
		title: "Courier Onboarding",
		path: "/courier/onboarding",
		purpose: "Explains the voluntary courier role: collect at the gate, walk to the hostel, and earn Swiggy credits. Includes safety guidance.",
		fields: [
			"How Campus Connect works",
			"Voluntary participation rules",
			"Safety guidelines"
		],
		actions: ["Start Verification", "Cancel"],
		scope: "Cancel must leave the student unregistered. Start Verification later opens institute email verification. Neither action runs yet."
	},
	{
		id: "courier-email-verification",
		role: "courier",
		title: "Institute Email Verification",
		path: "/courier/email-verification",
		purpose: "Courier-side verification of the official institute email, with a confirmation that the check finished inside the sub-30-second prototype target.",
		fields: [
			"Institute email",
			"OTP code",
			"Sub-30-second verification confirmation"
		],
		actions: ["Verify Email"],
		scope: "Distinct from the customer checkout verification screen, which also exposes Send OTP, resend, and profile activation. No email is sent here."
	},
	{
		id: "courier-profile",
		role: "courier",
		title: "Courier Profile",
		path: "/courier/profile",
		purpose: "Identity and history for a verified student courier.",
		fields: [
			"Verified student badge",
			"Institute email status",
			"Optional default home hostel",
			"Completed deliveries count"
		],
		actions: ["Update Home Hostel", "Save Profile"],
		scope: "Profile edits are not saved. There is no courier account in Phase 1."
	},
	{
		id: "courier-availability",
		role: "courier",
		title: "Availability Control",
		path: "/courier/availability",
		purpose: "The courier chooses whether they can be matched. Offline couriers are excluded from gate availability counts.",
		fields: [
			"Online / offline switch",
			"Active carrying capacity",
			"Link to the active Gate Pickup order"
		],
		actions: ["Go Online", "Go Offline"],
		scope: "The switch does not change availability. Later, going offline or accepting an incompatible order must immediately reduce suitable-courier counts.",
		constraint: "A registered courier with Gate Pickup is marked available only when this toggle is on. They may still reject every opportunity."
	},
	{
		id: "courier-own-order",
		role: "courier",
		title: "Own Order Arrival Status",
		path: "/courier/own-order",
		purpose: "Shows the courier's own Gate Pickup order and T_courier_gate, which Direction A matching uses as the start of the time window.",
		fields: [
			"Own Swiggy order ID",
			"Selected gate",
			"Live expected gate arrival time (T_courier_gate)"
		],
		actions: ["View Eligible Matching Orders"],
		scope: "No personal order exists yet. The arrival time is not calculated."
	},
	{
		id: "courier-opportunities",
		role: "courier",
		title: "Suitable Opportunities Feed",
		path: "/courier/opportunities",
		purpose: "Lists Hostel Delivery orders at the same gate that arrive under 5–7 minutes after the courier's own order, regardless of destination hostel.",
		fields: [
			"Same gate",
			"Time gap after the courier's own order, strictly under the configured threshold",
			"Destination hostel is shown but does not filter the list",
			"Carrying capacity and incompatible-commitment filters"
		],
		actions: ["Inspect Opportunity"],
		scope: "The feed is empty because matching is not running. Rejection must later remove only that courier's copy and offer the order to someone else, with no penalty."
	},
	{
		id: "courier-opportunity",
		role: "courier",
		title: "Opportunity Details",
		path: "/courier/opportunity",
		purpose: "One Hostel Delivery opportunity the courier can freely accept or reject. Shows whether the extra walk is convenient.",
		fields: [
			"Selected gate",
			"Expected arrival time",
			"Exact time gap, for example +4 minutes after your order",
			"Destination hostel",
			"Estimated Swiggy credit reward"
		],
		actions: ["Accept Delivery", "Reject"],
		scope: "Accept and Reject do nothing. Reward amounts are unresolved, so no credit figure is shown as real.",
		constraint: "Acceptance inside the 70% window still requires a reachability check before assignment."
	},
	{
		id: "courier-accepted-order",
		role: "courier",
		title: "Accepted Order Tracking",
		path: "/courier/accepted-order",
		purpose: "After acceptance, the courier tracks their own order and the assigned customer order through gate handover.",
		fields: [
			"Dual timeline: own order and assigned customer order",
			"Swiggy rider gate ETA",
			"Handover instructions"
		],
		actions: ["Open QR Scanner at Gate", "Cancel Assignment"],
		scope: "Cancellation does not re-open matching. Later, cancel re-opens matching only while the 70% deadline and reachability still hold."
	},
	{
		id: "courier-qr-handover",
		role: "courier",
		title: "QR Handover Confirmation",
		path: "/courier/qr-handover",
		purpose: "Records the timestamped custody transfer from the external Swiggy delivery partner to the student courier at the gate.",
		fields: ["Camera viewfinder or simulated scan trigger", "Custody transfer from Swiggy partner to student courier"],
		actions: ["Confirm QR Handover"],
		scope: "No camera and no scan are implemented. A later scan sets qr_handover_status to SCANNED_AT_GATE and prompts the customer to pay.",
		constraint: "A QR scan proves custody transfer only. It does not prove the food was never tampered with."
	},
	{
		id: "courier-payment-pending",
		role: "courier",
		title: "Payment Pending Status",
		path: "/courier/payment-pending",
		purpose: "Shown while the courier walks to the hostel if the customer has not paid. Food stays with the courier until the OTP is unlocked.",
		fields: ["Payment pending state", "Warning: \"Do not hand over food until OTP is unlocked.\""],
		actions: ["Refresh Payment Status", "Report Payment Delay"],
		scope: "Payment status is not refreshed. Payment Timeout and support escalation are named here but not executed. Wait duration, food handling, and courier compensation remain unresolved."
	},
	{
		id: "courier-otp-verification",
		role: "courier",
		title: "OTP Verification",
		path: "/courier/otp-verification",
		purpose: "At the hostel handover point the courier enters the customer's 4-digit OTP. The keypad stays locked until payment has succeeded.",
		fields: ["4-digit numeric keypad", "Unlocked only after customer payment succeeds"],
		actions: ["Verify OTP & Complete Handover"],
		scope: "Wrong OTPs must later block handover without moving the order to Delivered. No code is checked in Phase 1."
	},
	{
		id: "courier-delivery-completion",
		role: "courier",
		title: "Delivery Completion",
		path: "/courier/delivery-completion",
		purpose: "Confirms the handover and shows the Swiggy credits earned for the trip.",
		fields: [
			"Handover confirmation timestamp",
			"Swiggy credits earned",
			"Updated wallet balance"
		],
		actions: ["Return to Dashboard"],
		scope: "Credits are not issued. The reward value is unresolved and is not assumed to equal the customer fee."
	},
	{
		id: "courier-wallet",
		role: "courier",
		title: "Swiggy Credits Wallet",
		path: "/courier/wallet",
		purpose: "Courier reward balance and history after verified OTP handovers.",
		fields: [
			"Total accumulated Swiggy credits",
			"Transaction history by order ID",
			"Pending versus credited reward status"
		],
		actions: ["View History"],
		scope: "The wallet stays empty. No credit ledger is stored."
	},
	{
		id: "admin-orders",
		role: "admin",
		title: "Active Orders Overview",
		path: "/admin/orders",
		purpose: "Operations table of campus orders split by Gate Pickup versus Hostel Delivery and current state.",
		fields: [
			"Order id",
			"Delivery preference",
			"Gate",
			"Current delivery status"
		],
		actions: ["Filter by status/gate", "Inspect order log"],
		scope: "The table is an empty shell. Orders are not stored."
	},
	{
		id: "admin-gate-orders",
		role: "admin",
		title: "Gate-Wise Order Distribution",
		path: "/admin/gate-orders",
		purpose: "Volume of incoming Swiggy riders and pending student pickups at each approved gate.",
		fields: [
			"Gate",
			"Incoming Swiggy riders",
			"Pending student pickups",
			"Gate operational status"
		],
		actions: ["Toggle gate operational status"],
		scope: "Gate status cannot be toggled yet. Only the illustrative approved gates are listed."
	},
	{
		id: "admin-gate-couriers",
		role: "admin",
		title: "Gate-Wise Courier Availability",
		path: "/admin/gate-couriers",
		purpose: "Separates registered couriers, online couriers, and couriers who are eligible under the 5–7 minute rule.",
		fields: [
			"Gate",
			"Registered couriers",
			"Online couriers",
			"Eligible under 5–7 minutes"
		],
		actions: ["Inspect courier eligibility breakdown"],
		scope: "Eligibility is not calculated. The customer-facing counts and this panel must later use the same Direction B rule."
	},
	{
		id: "admin-matching",
		role: "admin",
		title: "Matching & Acceptance Status",
		path: "/admin/matching",
		purpose: "Trace of broadcasts, acceptances, rejections, and time-gap calculations.",
		fields: [
			"Opportunity",
			"Courier",
			"Decision",
			"Time gap",
			"Same-gate result"
		],
		actions: ["View matching trace logs"],
		scope: "No broadcast is sent. The matching function is deferred."
	},
	{
		id: "admin-deadlines",
		role: "admin",
		title: "70% Deadline Monitoring",
		path: "/admin/deadlines",
		purpose: "Shows how far each Hostel Delivery order is toward its acceptance cutoff, and whether fallback has triggered.",
		fields: [
			"Order placed time",
			"Expected gate arrival",
			"Deadline = placed + 0.70 × (gate arrival − placed)",
			"Elapsed percentage and fallback trigger"
		],
		actions: ["Simulate ETA shift", "Trigger timeout"],
		scope: "ETA simulation and timeout are inactive. The worked example in the specification (30 minutes, deadline at 21 minutes) is reference text only."
	},
	{
		id: "admin-qr-handover",
		role: "admin",
		title: "QR Handover Status",
		path: "/admin/qr-handover",
		purpose: "Timestamped log of custody transfers from external Swiggy riders to student couriers.",
		fields: [
			"Order",
			"Gate",
			"Courier",
			"Scan timestamp",
			"qr_handover_status"
		],
		actions: ["Audit custody timestamps"],
		scope: "No scans are recorded."
	},
	{
		id: "admin-payments",
		role: "admin",
		title: "Payment Status Monitor",
		path: "/admin/payments",
		purpose: "Tracks Payment Pending, Paid, and Payment Timeout after the gate QR scan.",
		fields: [
			"Order",
			"Fee (configured value)",
			"payment_status",
			"Timeout escalation"
		],
		actions: ["Trigger support escalation on timeout"],
		scope: "Escalation is inactive. Payment Timeout must remain a first-class state even though the wait policy is unresolved."
	},
	{
		id: "admin-otp-delivery",
		role: "admin",
		title: "OTP & Delivery Status",
		path: "/admin/otp-delivery",
		purpose: "Tracks OTP generation, failed attempts, and final hostel handover. OTP events must not exist before payment.",
		fields: [
			"OTP status",
			"Failed OTP attempts",
			"Handover completion"
		],
		actions: ["Inspect OTP verification logs"],
		scope: "No OTP is generated, stored, or logged."
	},
	{
		id: "admin-failures",
		role: "admin",
		title: "Failed Deliveries & Complaints",
		path: "/admin/failures",
		purpose: "Queue for unmatched fallbacks, courier cancellations, unpaid custody holds, and customer complaints. Swiggy stays the single customer-facing contact.",
		fields: [
			"Unmatched Gate Pickup fallbacks",
			"Courier cancellations",
			"Unpaid custody holds",
			"Customer complaints"
		],
		actions: ["Assign support resolution status"],
		scope: "The twelve documented edge cases are listed so they are not dropped from the design. None of the workflows run in Phase 1."
	},
	{
		id: "admin-analytics",
		role: "admin",
		title: "Performance Analytics",
		path: "/admin/analytics",
		purpose: "Prototype metrics for a later campus pilot. The pilot figures in the specification are illustrative, not live results.",
		fields: [
			"70% window acceptance rate",
			"Gate Pickup conversion rate",
			"Average gate-to-hostel time",
			"Payment completion rate"
		],
		actions: ["Export prototype metrics"],
		scope: "Export is disabled. There are no completed deliveries to measure."
	}
];
var byId = new Map(screens.map((screen) => [screen.id, screen]));
function getScreen(id) {
	const screen = byId.get(id);
	if (!screen) throw new Error(`Unknown screen: ${id}`);
	return screen;
}
function screensForRole(role) {
	return screens.filter((screen) => screen.role === role);
}
function screenIndexLabel(screen) {
	const group = screensForRole(screen.role);
	return `${group.findIndex((item) => item.id === screen.id) + 1} of ${group.length}`;
}
async function fetchHealth() {
	try {
		const response = await fetch("/api/health");
		if (!response.ok) return {
			state: "down",
			message: `API responded with HTTP ${response.status}`
		};
		const body = await response.json();
		if (!body || body.ok !== true || !body.data?.service) return {
			state: "down",
			message: "API returned an unexpected payload"
		};
		return {
			state: "up",
			service: body.data.service
		};
	} catch {
		return {
			state: "down",
			message: "Backend unavailable"
		};
	}
}
function HealthStatus() {
	const [health, setHealth] = (0, import_react.useState)({ state: "loading" });
	(0, import_react.useEffect)(() => {
		let active = true;
		fetchHealth().then((result) => {
			if (active) setHealth(result);
		}).catch(() => {
			if (active) setHealth({
				state: "down",
				message: "Backend unavailable"
			});
		});
		return () => {
			active = false;
		};
	}, []);
	const label = health.state === "loading" ? "Checking API" : health.state === "up" ? "API connected" : "API unavailable";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "health",
		"data-state": health.state,
		title: health.state === "down" ? health.message : "Phase 1 health check",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { "aria-hidden": "true" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })]
	});
}
var roles = [
	"customer",
	"courier",
	"admin"
];
function roleFromPath(pathname) {
	if (pathname.startsWith("/customer")) return "customer";
	if (pathname.startsWith("/courier")) return "courier";
	if (pathname.startsWith("/admin")) return "admin";
	return null;
}
function Shell({ pathname, children }) {
	const activeRole = roleFromPath(pathname);
	const sideScreens = activeRole ? screensForRole(activeRole) : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "shell",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "skip-link",
				href: "#main",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "topbar",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "brand",
						href: "/",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mark",
							"aria-hidden": "true",
							children: "CC"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "brand-name",
							children: "Campus Connect"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "brand-sub",
							children: "Student last-mile · Phase 1"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "role-switch",
						"aria-label": "Demo role switcher",
						children: roles.map((role) => {
							const href = screensForRole(role)[0]?.path ?? "/";
							const current = roleFromPath(pathname) === role;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href,
								"aria-current": current ? "page" : void 0,
								children: ROLE_LABEL[role]
							}, role);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "topbar-spacer" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HealthStatus, {})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "body",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "sidenav",
					"aria-label": activeRole ? `${ROLE_LABEL[activeRole]} screens` : "Roles",
					children: activeRole ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: ROLE_LABEL[activeRole] }), sideScreens.map((screen) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: screen.path,
						"aria-current": pathname === screen.path ? "page" : void 0,
						children: screen.title
					}, screen.id))] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Roles" }), roles.map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: screensForRole(role)[0]?.path ?? "/",
						children: ROLE_LABEL[role]
					}, role))] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					id: "main",
					className: "content",
					children
				})]
			})
		]
	});
}
function Button({ variant = "primary", className, type = "button", ...props }) {
	const classes = [
		"btn",
		variant === "secondary" ? "btn-secondary" : "",
		className
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: classes,
		...props
	});
}
function Card({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "card",
		children: [title ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: title }) : null, children]
	});
}
function Alert({ tone = "info", title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "alert",
		"data-tone": tone,
		role: tone === "danger" ? "alert" : "status",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children })]
	});
}
function PageHeader({ kicker, title, description }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "kicker",
			children: kicker
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: title }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "lede",
			children: description
		})
	] });
}
function EmptyState({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "empty",
		children
	});
}
function TextField({ label, placeholder, type = "text" }) {
	const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "field",
		htmlFor: id,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			id,
			type,
			placeholder,
			disabled: true
		})]
	});
}
function NotFoundPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "stack",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			kicker: "404",
			title: "This page is not part of Campus Connect.",
			description: "The address does not match the customer, student courier, or admin views in this prototype."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href: "/",
			children: "Back to the overview"
		}) })]
	});
}
var styles_default = "/assets/styles-D7qERQMc.css";
var Route$37 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Swiggy Campus Connect" },
			{
				name: "theme-color",
				content: "#FC8019"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,560;8..60,650&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: RootComponent,
	notFoundComponent: NotFoundPage
});
function RootComponent() {
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
				pathname,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	});
}
var $$splitComponentImporter$34 = () => import("./routes-R4CVxR43.mjs");
var Route$36 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$34, "component") });
var $$splitComponentImporter$33 = () => import("./analytics-DHufNk5e.mjs");
var Route$35 = createFileRoute("/admin/analytics")({ component: lazyRouteComponent($$splitComponentImporter$33, "component") });
var $$splitComponentImporter$32 = () => import("./deadlines-mHdXQEip.mjs");
var Route$34 = createFileRoute("/admin/deadlines")({ component: lazyRouteComponent($$splitComponentImporter$32, "component") });
var $$splitComponentImporter$31 = () => import("./failures-PR3DzEzo.mjs");
var Route$33 = createFileRoute("/admin/failures")({ component: lazyRouteComponent($$splitComponentImporter$31, "component") });
var $$splitComponentImporter$30 = () => import("./gate-couriers-C0x0Rxdn.mjs");
var Route$32 = createFileRoute("/admin/gate-couriers")({ component: lazyRouteComponent($$splitComponentImporter$30, "component") });
var $$splitComponentImporter$29 = () => import("./gate-orders-CZwYm7L-.mjs");
var Route$31 = createFileRoute("/admin/gate-orders")({ component: lazyRouteComponent($$splitComponentImporter$29, "component") });
var $$splitComponentImporter$28 = () => import("./matching-DQjQkj-q.mjs");
var Route$30 = createFileRoute("/admin/matching")({ component: lazyRouteComponent($$splitComponentImporter$28, "component") });
var $$splitComponentImporter$27 = () => import("./orders-BLZXuljk.mjs");
var Route$29 = createFileRoute("/admin/orders")({ component: lazyRouteComponent($$splitComponentImporter$27, "component") });
var $$splitComponentImporter$26 = () => import("./otp-delivery-Rv98p9zw.mjs");
var Route$28 = createFileRoute("/admin/otp-delivery")({ component: lazyRouteComponent($$splitComponentImporter$26, "component") });
var $$splitComponentImporter$25 = () => import("./payments-BYvn0BAC.mjs");
var Route$27 = createFileRoute("/admin/payments")({ component: lazyRouteComponent($$splitComponentImporter$25, "component") });
var $$splitComponentImporter$24 = () => import("./qr-handover-BwD3w3rP.mjs");
var Route$26 = createFileRoute("/admin/qr-handover")({ component: lazyRouteComponent($$splitComponentImporter$24, "component") });
var Route$25 = createFileRoute("/api/$")({ server: { handlers: {
	GET: async ({ request }) => unknown(request),
	POST: async ({ request }) => unknown(request),
	PUT: async ({ request }) => unknown(request),
	PATCH: async ({ request }) => unknown(request),
	DELETE: async ({ request }) => unknown(request)
} } });
function unknown(request) {
	const url = new URL(request.url);
	return Response.json({
		ok: false,
		error: {
			code: "NOT_FOUND",
			message: `No API route for ${request.method} ${url.pathname}`
		}
	}, { status: 404 });
}
var health = {
	ok: true,
	data: {
		service: "swiggy-campus-connect-api",
		status: "running",
		phase: 1
	}
};
var Route$24 = createFileRoute("/api/health")({ server: { handlers: { GET: async () => Response.json(health) } } });
var $$splitComponentImporter$23 = () => import("./accepted-order-DMWVL_xJ.mjs");
var Route$23 = createFileRoute("/courier/accepted-order")({ component: lazyRouteComponent($$splitComponentImporter$23, "component") });
var $$splitComponentImporter$22 = () => import("./availability-BMAA42fF.mjs");
var Route$22 = createFileRoute("/courier/availability")({ component: lazyRouteComponent($$splitComponentImporter$22, "component") });
var $$splitComponentImporter$21 = () => import("./delivery-completion-CSDgbjbV.mjs");
var Route$21 = createFileRoute("/courier/delivery-completion")({ component: lazyRouteComponent($$splitComponentImporter$21, "component") });
var $$splitComponentImporter$20 = () => import("./email-verification-D9hKidTA.mjs");
var Route$20 = createFileRoute("/courier/email-verification")({ component: lazyRouteComponent($$splitComponentImporter$20, "component") });
var $$splitComponentImporter$19 = () => import("./onboarding-UPMisVI0.mjs");
var Route$19 = createFileRoute("/courier/onboarding")({ component: lazyRouteComponent($$splitComponentImporter$19, "component") });
var $$splitComponentImporter$18 = () => import("./opportunities-5NAycrF3.mjs");
var Route$18 = createFileRoute("/courier/opportunities")({ component: lazyRouteComponent($$splitComponentImporter$18, "component") });
var $$splitComponentImporter$17 = () => import("./opportunity-CuWaUeyy.mjs");
var Route$17 = createFileRoute("/courier/opportunity")({ component: lazyRouteComponent($$splitComponentImporter$17, "component") });
var $$splitComponentImporter$16 = () => import("./otp-verification-DsHf5DM2.mjs");
var Route$16 = createFileRoute("/courier/otp-verification")({ component: lazyRouteComponent($$splitComponentImporter$16, "component") });
var $$splitComponentImporter$15 = () => import("./own-order-EjZ8eRnR.mjs");
var Route$15 = createFileRoute("/courier/own-order")({ component: lazyRouteComponent($$splitComponentImporter$15, "component") });
var $$splitComponentImporter$14 = () => import("./payment-pending-a_7MKZ_9.mjs");
var Route$14 = createFileRoute("/courier/payment-pending")({ component: lazyRouteComponent($$splitComponentImporter$14, "component") });
var $$splitComponentImporter$13 = () => import("./profile-CSikidMk.mjs");
var Route$13 = createFileRoute("/courier/profile")({ component: lazyRouteComponent($$splitComponentImporter$13, "component") });
var $$splitComponentImporter$12 = () => import("./qr-handover-DgyMPl3T.mjs");
var Route$12 = createFileRoute("/courier/qr-handover")({ component: lazyRouteComponent($$splitComponentImporter$12, "component") });
var $$splitComponentImporter$11 = () => import("./wallet-Cs-QI3VC.mjs");
var Route$11 = createFileRoute("/courier/wallet")({ component: lazyRouteComponent($$splitComponentImporter$11, "component") });
var $$splitComponentImporter$10 = () => import("./courier-assigned-B4nV1fVu.mjs");
var Route$10 = createFileRoute("/customer/courier-assigned")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
var $$splitComponentImporter$9 = () => import("./delivery-confirmation-DpWRZinJ.mjs");
var Route$9 = createFileRoute("/customer/delivery-confirmation")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./delivery-options-iEFr3AHy.mjs");
var Route$8 = createFileRoute("/customer/delivery-options")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("./earn-credits-BbgBvVog.mjs");
var Route$7 = createFileRoute("/customer/earn-credits")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
var $$splitComponentImporter$6 = () => import("./email-verification-aqZP5TpU.mjs");
var Route$6 = createFileRoute("/customer/email-verification")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitComponentImporter$5 = () => import("./fee-payment-CSfPA5vY.mjs");
var Route$5 = createFileRoute("/customer/fee-payment")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./food-selection-w0I4EIXm.mjs");
var Route$4 = createFileRoute("/customer/food-selection")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./gate-availability-DY5rb44T.mjs");
var Route$3 = createFileRoute("/customer/gate-availability")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./gate-selection-BA66bo2K.mjs");
var Route$2 = createFileRoute("/customer/gate-selection")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./order-tracking-BhYxt-bd.mjs");
var Route$1 = createFileRoute("/customer/order-tracking")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./otp-CDnQh_V7.mjs");
var Route = createFileRoute("/customer/otp")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var rootRouteChildren = {
	IndexRoute: Route$36.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$37
	}),
	AdminAnalyticsRoute: Route$35.update({
		id: "/admin/analytics",
		path: "/admin/analytics",
		getParentRoute: () => Route$37
	}),
	AdminDeadlinesRoute: Route$34.update({
		id: "/admin/deadlines",
		path: "/admin/deadlines",
		getParentRoute: () => Route$37
	}),
	AdminFailuresRoute: Route$33.update({
		id: "/admin/failures",
		path: "/admin/failures",
		getParentRoute: () => Route$37
	}),
	AdminGateCouriersRoute: Route$32.update({
		id: "/admin/gate-couriers",
		path: "/admin/gate-couriers",
		getParentRoute: () => Route$37
	}),
	AdminGateOrdersRoute: Route$31.update({
		id: "/admin/gate-orders",
		path: "/admin/gate-orders",
		getParentRoute: () => Route$37
	}),
	AdminMatchingRoute: Route$30.update({
		id: "/admin/matching",
		path: "/admin/matching",
		getParentRoute: () => Route$37
	}),
	AdminOrdersRoute: Route$29.update({
		id: "/admin/orders",
		path: "/admin/orders",
		getParentRoute: () => Route$37
	}),
	AdminOtpDeliveryRoute: Route$28.update({
		id: "/admin/otp-delivery",
		path: "/admin/otp-delivery",
		getParentRoute: () => Route$37
	}),
	AdminPaymentsRoute: Route$27.update({
		id: "/admin/payments",
		path: "/admin/payments",
		getParentRoute: () => Route$37
	}),
	AdminQrHandoverRoute: Route$26.update({
		id: "/admin/qr-handover",
		path: "/admin/qr-handover",
		getParentRoute: () => Route$37
	}),
	ApiSplatRoute: Route$25.update({
		id: "/api/$",
		path: "/api/$",
		getParentRoute: () => Route$37
	}),
	ApiHealthRoute: Route$24.update({
		id: "/api/health",
		path: "/api/health",
		getParentRoute: () => Route$37
	}),
	CourierAcceptedOrderRoute: Route$23.update({
		id: "/courier/accepted-order",
		path: "/courier/accepted-order",
		getParentRoute: () => Route$37
	}),
	CourierAvailabilityRoute: Route$22.update({
		id: "/courier/availability",
		path: "/courier/availability",
		getParentRoute: () => Route$37
	}),
	CourierDeliveryCompletionRoute: Route$21.update({
		id: "/courier/delivery-completion",
		path: "/courier/delivery-completion",
		getParentRoute: () => Route$37
	}),
	CourierEmailVerificationRoute: Route$20.update({
		id: "/courier/email-verification",
		path: "/courier/email-verification",
		getParentRoute: () => Route$37
	}),
	CourierOnboardingRoute: Route$19.update({
		id: "/courier/onboarding",
		path: "/courier/onboarding",
		getParentRoute: () => Route$37
	}),
	CourierOpportunitiesRoute: Route$18.update({
		id: "/courier/opportunities",
		path: "/courier/opportunities",
		getParentRoute: () => Route$37
	}),
	CourierOpportunityRoute: Route$17.update({
		id: "/courier/opportunity",
		path: "/courier/opportunity",
		getParentRoute: () => Route$37
	}),
	CourierOtpVerificationRoute: Route$16.update({
		id: "/courier/otp-verification",
		path: "/courier/otp-verification",
		getParentRoute: () => Route$37
	}),
	CourierOwnOrderRoute: Route$15.update({
		id: "/courier/own-order",
		path: "/courier/own-order",
		getParentRoute: () => Route$37
	}),
	CourierPaymentPendingRoute: Route$14.update({
		id: "/courier/payment-pending",
		path: "/courier/payment-pending",
		getParentRoute: () => Route$37
	}),
	CourierProfileRoute: Route$13.update({
		id: "/courier/profile",
		path: "/courier/profile",
		getParentRoute: () => Route$37
	}),
	CourierQrHandoverRoute: Route$12.update({
		id: "/courier/qr-handover",
		path: "/courier/qr-handover",
		getParentRoute: () => Route$37
	}),
	CourierWalletRoute: Route$11.update({
		id: "/courier/wallet",
		path: "/courier/wallet",
		getParentRoute: () => Route$37
	}),
	CustomerCourierAssignedRoute: Route$10.update({
		id: "/customer/courier-assigned",
		path: "/customer/courier-assigned",
		getParentRoute: () => Route$37
	}),
	CustomerDeliveryConfirmationRoute: Route$9.update({
		id: "/customer/delivery-confirmation",
		path: "/customer/delivery-confirmation",
		getParentRoute: () => Route$37
	}),
	CustomerDeliveryOptionsRoute: Route$8.update({
		id: "/customer/delivery-options",
		path: "/customer/delivery-options",
		getParentRoute: () => Route$37
	}),
	CustomerEarnCreditsRoute: Route$7.update({
		id: "/customer/earn-credits",
		path: "/customer/earn-credits",
		getParentRoute: () => Route$37
	}),
	CustomerEmailVerificationRoute: Route$6.update({
		id: "/customer/email-verification",
		path: "/customer/email-verification",
		getParentRoute: () => Route$37
	}),
	CustomerFeePaymentRoute: Route$5.update({
		id: "/customer/fee-payment",
		path: "/customer/fee-payment",
		getParentRoute: () => Route$37
	}),
	CustomerFoodSelectionRoute: Route$4.update({
		id: "/customer/food-selection",
		path: "/customer/food-selection",
		getParentRoute: () => Route$37
	}),
	CustomerGateAvailabilityRoute: Route$3.update({
		id: "/customer/gate-availability",
		path: "/customer/gate-availability",
		getParentRoute: () => Route$37
	}),
	CustomerGateSelectionRoute: Route$2.update({
		id: "/customer/gate-selection",
		path: "/customer/gate-selection",
		getParentRoute: () => Route$37
	}),
	CustomerOrderTrackingRoute: Route$1.update({
		id: "/customer/order-tracking",
		path: "/customer/order-tracking",
		getParentRoute: () => Route$37
	}),
	CustomerOtpRoute: Route.update({
		id: "/customer/otp",
		path: "/customer/otp",
		getParentRoute: () => Route$37
	})
};
var routeTree = Route$37._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent,
		scrollRestoration: true
	});
}
//#endregion
export { EmptyState as a, ROLE_LABEL as c, screensForRole as d, Card as i, getScreen as l, Alert as n, PageHeader as o, Button as r, TextField as s, router_exports as t, screenIndexLabel as u };

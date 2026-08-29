globalThis.__nitro_main__ = import.meta.url;
import { i as HTTPError, n as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/assets/AppShell-D_qLqlr6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"477b-XZGIAlQU3kpPn1cjXVtS0oOqm3k\"",
		"mtime": "2026-08-29T18:07:03.519Z",
		"size": 18299,
		"path": "../public/assets/AppShell-D_qLqlr6.js"
	},
	"/assets/assistant-D5Xp0WVR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f20-7pecQRex1f0ionYR9Z3Sj4wgC+Y\"",
		"mtime": "2026-08-29T18:07:03.526Z",
		"size": 7968,
		"path": "../public/assets/assistant-D5Xp0WVR.js"
	},
	"/assets/check-Cd3nWbmA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"72-TmFUEGRxuNjcgliYZeD1qU5IK8Q\"",
		"mtime": "2026-08-29T18:07:03.527Z",
		"size": 114,
		"path": "../public/assets/check-Cd3nWbmA.js"
	},
	"/assets/arrow-right-D1P0xGmn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9b-BSqXhEyBab4GjkIVqsDypzuTDyU\"",
		"mtime": "2026-08-29T18:07:03.525Z",
		"size": 155,
		"path": "../public/assets/arrow-right-D1P0xGmn.js"
	},
	"/assets/cloud-rain-BtP7745D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10e-73mB0Z0JO2Dc85ZwcgrB+MwNb1U\"",
		"mtime": "2026-08-29T18:07:03.527Z",
		"size": 270,
		"path": "../public/assets/cloud-rain-BtP7745D.js"
	},
	"/assets/farm-CXuyaTKJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7c8-QVrC8bIPKCSGTKG6r8FYDwFH1aE\"",
		"mtime": "2026-08-29T18:07:03.529Z",
		"size": 1992,
		"path": "../public/assets/farm-CXuyaTKJ.js"
	},
	"/assets/crop-health-DyhvFwXM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a4c-olgpUfSpulyhOf5fi0XcXByll3E\"",
		"mtime": "2026-08-29T18:07:03.528Z",
		"size": 6732,
		"path": "../public/assets/crop-health-DyhvFwXM.js"
	},
	"/assets/FarmerForm-WElQn_LH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"593b-bJjOpOiT2AcYznJSQn+mQMj+y0s\"",
		"mtime": "2026-08-29T18:07:03.524Z",
		"size": 22843,
		"path": "../public/assets/FarmerForm-WElQn_LH.js"
	},
	"/assets/fileRoute-DgjH5mAh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f99-28wp/TLIcb6GndA59FpK6pOpyaA\"",
		"mtime": "2026-08-29T18:07:03.530Z",
		"size": 3993,
		"path": "../public/assets/fileRoute-DgjH5mAh.js"
	},
	"/assets/help-ChTqvFbJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"124-6Djeqx5G7PRzafEPKAmVA0FcT4s\"",
		"mtime": "2026-08-29T18:07:03.531Z",
		"size": 292,
		"path": "../public/assets/help-ChTqvFbJ.js"
	},
	"/assets/home-BJleO4N4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a2f-2ktpYRNA0MwaY7fZjAdSupifNls\"",
		"mtime": "2026-08-29T18:07:03.532Z",
		"size": 6703,
		"path": "../public/assets/home-BJleO4N4.js"
	},
	"/assets/i18n-eHfgGjbp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"83fa-WDl1QGCT+Ym2YPY2ifYt+3MD3uI\"",
		"mtime": "2026-08-29T18:07:03.533Z",
		"size": 33786,
		"path": "../public/assets/i18n-eHfgGjbp.js"
	},
	"/assets/index-DFKrAdNj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5dd2f-Gc1zzUM2xOdgVnCpyOnVGmLydv8\"",
		"mtime": "2026-08-29T18:07:03.518Z",
		"size": 384303,
		"path": "../public/assets/index-DFKrAdNj.js"
	},
	"/assets/login-DNZ8IttA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e9c-tQm8vIhWDByQ+pO8M2Q46SpkTIs\"",
		"mtime": "2026-08-29T18:07:03.534Z",
		"size": 7836,
		"path": "../public/assets/login-DNZ8IttA.js"
	},
	"/assets/market-3MJzCoYq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d09-ClJ1ubQT2TSoIg9u0efqxg7uwp0\"",
		"mtime": "2026-08-29T18:07:03.535Z",
		"size": 3337,
		"path": "../public/assets/market-3MJzCoYq.js"
	},
	"/assets/map-pin-C1OUY3Qh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f9-zT6UA8+izheiKh7FKEVJZkIh/H0\"",
		"mtime": "2026-08-29T18:07:03.534Z",
		"size": 249,
		"path": "../public/assets/map-pin-C1OUY3Qh.js"
	},
	"/assets/mic-off-CF_S548Q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d8-rOeALC14put8ezf6GY6TN9G6zP0\"",
		"mtime": "2026-08-29T18:07:03.536Z",
		"size": 472,
		"path": "../public/assets/mic-off-CF_S548Q.js"
	},
	"/assets/onboarding-Ba3rYn5C.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-813BuxUuUM2o1Mvf/7mOX9V1r+0\"",
		"mtime": "2026-08-29T18:07:03.539Z",
		"size": 144,
		"path": "../public/assets/onboarding-Ba3rYn5C.js"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"ae-hLVBrSrDdpIw3Xl0dJPRkupPepQ\"",
		"mtime": "2026-08-28T16:41:25.220Z",
		"size": 174,
		"path": "../public/robots.txt"
	},
	"/assets/notifications-DbafLFbH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b8-qyoAGaz8/kcLPregXUsH18NZ1Dg\"",
		"mtime": "2026-08-29T18:07:03.538Z",
		"size": 696,
		"path": "../public/assets/notifications-DbafLFbH.js"
	},
	"/assets/india-map-eYDK-r-R.png": {
		"type": "image/png",
		"etag": "\"1fcc6-Ha2pM/AU0e0vnJCw1n+0BPSRc+I\"",
		"mtime": "2026-08-29T18:07:03.560Z",
		"size": 130246,
		"path": "../public/assets/india-map-eYDK-r-R.png"
	},
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"1e57fc-/EOsEL3X0VEgu8MnCC7dnG8mrSs\"",
		"mtime": "2026-08-29T09:04:57.860Z",
		"size": 1988604,
		"path": "../public/favicon.ico"
	},
	"/Final_logo.png": {
		"type": "image/png",
		"etag": "\"1e57fc-/EOsEL3X0VEgu8MnCC7dnG8mrSs\"",
		"mtime": "2026-08-29T09:04:57.860Z",
		"size": 1988604,
		"path": "../public/Final_logo.png"
	},
	"/assets/public-apis-Cj66Vm1x.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"61df-wscHTMFY+qgGb4VQCWMSA2ijc6M\"",
		"mtime": "2026-08-29T18:07:03.541Z",
		"size": 25055,
		"path": "../public/assets/public-apis-Cj66Vm1x.js"
	},
	"/assets/profile-BC-O6p2U.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1210-B1XIIb3zNAVGVBLFLnbbVH+kJmc\"",
		"mtime": "2026-08-29T18:07:03.540Z",
		"size": 4624,
		"path": "../public/assets/profile-BC-O6p2U.js"
	},
	"/assets/routes-C8F_WF8H.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17e9-vCnmIb/Gmp+yXOBy7aEuTEziQEQ\"",
		"mtime": "2026-08-29T18:07:03.544Z",
		"size": 6121,
		"path": "../public/assets/routes-C8F_WF8H.js"
	},
	"/assets/schemes-DpkFaSg8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"29f1-1cX0B9lulKRJThYGm53+uXhxANs\"",
		"mtime": "2026-08-29T18:07:03.544Z",
		"size": 10737,
		"path": "../public/assets/schemes-DpkFaSg8.js"
	},
	"/assets/refresh-cw-KRQPzAKD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"137-mGyyBWrZWCsvM+w6/m8Qbi5Aymw\"",
		"mtime": "2026-08-29T18:07:03.542Z",
		"size": 311,
		"path": "../public/assets/refresh-cw-KRQPzAKD.js"
	},
	"/assets/send-CaQfmj_j.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"118-QlnyxKz+sZ5003oCusANDo5a+sQ\"",
		"mtime": "2026-08-29T18:07:03.545Z",
		"size": 280,
		"path": "../public/assets/send-CaQfmj_j.js"
	},
	"/assets/sparkles-D-VZi48B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e4-0PPyX1L3RR+1AiK2oP2t/tDMbxQ\"",
		"mtime": "2026-08-29T18:07:03.548Z",
		"size": 484,
		"path": "../public/assets/sparkles-D-VZi48B.js"
	},
	"/assets/stability-H9Fm6hmZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"159f-jTJrDjNuCwqkQw1SXXGlUlROAg4\"",
		"mtime": "2026-08-29T18:07:03.550Z",
		"size": 5535,
		"path": "../public/assets/stability-H9Fm6hmZ.js"
	},
	"/assets/support-DuXaklqP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c0-hZ/OvhzdplPieR3fHdMqbm9fLbI\"",
		"mtime": "2026-08-29T18:07:03.551Z",
		"size": 1216,
		"path": "../public/assets/support-DuXaklqP.js"
	},
	"/assets/today-BeCVxAoC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"28c-xMr+50zSxRyQwttsae7HKqCIc1w\"",
		"mtime": "2026-08-29T18:07:03.551Z",
		"size": 652,
		"path": "../public/assets/today-BeCVxAoC.js"
	},
	"/assets/user-BEzh89ss.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"34e-mQnum0feMNH84cQ5GjiGsE3oHuU\"",
		"mtime": "2026-08-29T18:07:03.553Z",
		"size": 846,
		"path": "../public/assets/user-BEzh89ss.js"
	},
	"/assets/useQuery-C0FQUBUM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58b1-BFd2zJ3/t7Ip28eiLH55sIiw8lo\"",
		"mtime": "2026-08-29T18:07:03.552Z",
		"size": 22705,
		"path": "../public/assets/useQuery-C0FQUBUM.js"
	},
	"/assets/weather-eGME3y1o.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1eff-g0fRR/Q45adWUNazPlPaPMgnx5M\"",
		"mtime": "2026-08-29T18:07:03.554Z",
		"size": 7935,
		"path": "../public/assets/weather-eGME3y1o.js"
	},
	"/assets/volume-x-__RqjTTU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cd-vuoay1izUzmoBS8O/MOHbjHnQEc\"",
		"mtime": "2026-08-29T18:07:03.553Z",
		"size": 717,
		"path": "../public/assets/volume-x-__RqjTTU.js"
	},
	"/assets/styles-LMJEYzrt.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1c52c-IwwxJxG8xNil7ZCTXvk/SW7EzXY\"",
		"mtime": "2026-08-29T18:07:03.561Z",
		"size": 116012,
		"path": "../public/assets/styles-LMJEYzrt.css"
	},
	"/assets/x-DD5B8on7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-exa+ouDnUk3wGPAsxjGX0rJ9ois\"",
		"mtime": "2026-08-29T18:07:03.557Z",
		"size": 144,
		"path": "../public/assets/x-DD5B8on7.js"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"1e57fc-/EOsEL3X0VEgu8MnCC7dnG8mrSs\"",
		"mtime": "2026-08-29T09:04:57.860Z",
		"size": 1988604,
		"path": "../public/favicon.png"
	},
	"/assets/Final_logo-BFl6VCMl.png": {
		"type": "image/png",
		"etag": "\"1e57fc-/EOsEL3X0VEgu8MnCC7dnG8mrSs\"",
		"mtime": "2026-08-29T18:07:03.559Z",
		"size": 1988604,
		"path": "../public/assets/Final_logo-BFl6VCMl.png"
	},
	"/assets/sprout-O27eGt9c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"96e28-Obt2K1OYuqsDWpCNNwMOOzo88Zc\"",
		"mtime": "2026-08-29T18:07:03.549Z",
		"size": 618024,
		"path": "../public/assets/sprout-O27eGt9c.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_Fk8NoR = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_Fk8NoR
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };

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
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"ae-hLVBrSrDdpIw3Xl0dJPRkupPepQ\"",
		"mtime": "2026-08-28T16:41:25.220Z",
		"size": 174,
		"path": "../public/robots.txt"
	},
	"/assets/AppShell-CbifANWM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"493d-2deYymVp3KUJB3JsY4uR+DAW44s\"",
		"mtime": "2026-08-29T09:50:41.106Z",
		"size": 18749,
		"path": "../public/assets/AppShell-CbifANWM.js"
	},
	"/assets/crop-health-DPj6s4Oo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a4c-SA8/aXDDTrrd1OlytL3hgOmAfS4\"",
		"mtime": "2026-08-29T09:50:41.113Z",
		"size": 6732,
		"path": "../public/assets/crop-health-DPj6s4Oo.js"
	},
	"/assets/arrow-right-DwSJb1lJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9b-lprST316OZEILZuaecxd/iEe7oU\"",
		"mtime": "2026-08-29T09:50:41.111Z",
		"size": 155,
		"path": "../public/assets/arrow-right-DwSJb1lJ.js"
	},
	"/assets/assistant-CxdrRMmK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f20-O0cLHsP59sJFxoN9QoEV+4TPiG0\"",
		"mtime": "2026-08-29T09:50:41.112Z",
		"size": 7968,
		"path": "../public/assets/assistant-CxdrRMmK.js"
	},
	"/assets/check-BzZ7K7MO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"72-keUmb1CXR75GUpjgMp6rY+HU3ug\"",
		"mtime": "2026-08-29T09:50:41.112Z",
		"size": 114,
		"path": "../public/assets/check-BzZ7K7MO.js"
	},
	"/assets/FarmerForm-BMwMfh95.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"593b-A96b+EcSEGFET4tQjZaga+vGp34\"",
		"mtime": "2026-08-29T09:50:41.111Z",
		"size": 22843,
		"path": "../public/assets/FarmerForm-BMwMfh95.js"
	},
	"/assets/fileRoute-XUHBmGb-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f9b-Uq3plh/II/ko45nnVCDwGmPQYgU\"",
		"mtime": "2026-08-29T09:50:41.114Z",
		"size": 3995,
		"path": "../public/assets/fileRoute-XUHBmGb-.js"
	},
	"/assets/cloud-rain-BNP0cxCE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10e-F1QT+Yqv7xdD86XMs1nGvpzH0zw\"",
		"mtime": "2026-08-29T09:50:41.113Z",
		"size": 270,
		"path": "../public/assets/cloud-rain-BNP0cxCE.js"
	},
	"/assets/farm-tQF6_rCm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7c8-9/60kCKZgt6VIHPUzWLA3VDBo5g\"",
		"mtime": "2026-08-29T09:50:41.114Z",
		"size": 1992,
		"path": "../public/assets/farm-tQF6_rCm.js"
	},
	"/assets/home-D8wCH4uX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a34-Ednn7gvsaGsR6O7FHMFSh1207E4\"",
		"mtime": "2026-08-29T09:50:41.115Z",
		"size": 6708,
		"path": "../public/assets/home-D8wCH4uX.js"
	},
	"/assets/i18n-DJMtueo8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"83fa-Uzh9Jk2srZR6TKfbHhcF+Pg+BDw\"",
		"mtime": "2026-08-29T09:50:41.116Z",
		"size": 33786,
		"path": "../public/assets/i18n-DJMtueo8.js"
	},
	"/assets/help-CPqrcwvx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"124-YhUtDIfNK2f7vL5HzvtSPSj+Vks\"",
		"mtime": "2026-08-29T09:50:41.115Z",
		"size": 292,
		"path": "../public/assets/help-CPqrcwvx.js"
	},
	"/assets/login-DEiOvuYV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e9c-QnszeLV8vLmqNyjetBdIB0cmaY0\"",
		"mtime": "2026-08-29T09:50:41.117Z",
		"size": 7836,
		"path": "../public/assets/login-DEiOvuYV.js"
	},
	"/assets/market-VXdkeCNJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d09-Ysj15RwauPKhvPDzcDUaMV1W3dA\"",
		"mtime": "2026-08-29T09:50:41.121Z",
		"size": 3337,
		"path": "../public/assets/market-VXdkeCNJ.js"
	},
	"/assets/map-pin-AjjaloZ2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f9-P4a3Djem6YiY+StLI2jfqxg8mbo\"",
		"mtime": "2026-08-29T09:50:41.117Z",
		"size": 249,
		"path": "../public/assets/map-pin-AjjaloZ2.js"
	},
	"/assets/mic-off-D_qUNGI-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d8-/Ly7vCHNDTfQ0e/SZLwEJOBF740\"",
		"mtime": "2026-08-29T09:50:41.126Z",
		"size": 472,
		"path": "../public/assets/mic-off-D_qUNGI-.js"
	},
	"/assets/onboarding-CEd6Rv2T.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-u+V37yiZjvm28/12Gu8iAVwncFM\"",
		"mtime": "2026-08-29T09:50:41.132Z",
		"size": 144,
		"path": "../public/assets/onboarding-CEd6Rv2T.js"
	},
	"/assets/notifications-B8JAZVei.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b8-lRqOo3a1VcRfmvSvlSmTEOPzfYw\"",
		"mtime": "2026-08-29T09:50:41.130Z",
		"size": 696,
		"path": "../public/assets/notifications-B8JAZVei.js"
	},
	"/assets/index-X-EaMIeq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5d8c5-6c0FqXvzlqaudKHxw7lanQlss0g\"",
		"mtime": "2026-08-29T09:50:41.105Z",
		"size": 383173,
		"path": "../public/assets/index-X-EaMIeq.js"
	},
	"/assets/india-map-eYDK-r-R.png": {
		"type": "image/png",
		"etag": "\"1fcc6-Ha2pM/AU0e0vnJCw1n+0BPSRc+I\"",
		"mtime": "2026-08-29T09:50:41.144Z",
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
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"1e57fc-/EOsEL3X0VEgu8MnCC7dnG8mrSs\"",
		"mtime": "2026-08-29T09:04:57.860Z",
		"size": 1988604,
		"path": "../public/favicon.png"
	},
	"/Final_logo.png": {
		"type": "image/png",
		"etag": "\"1e57fc-/EOsEL3X0VEgu8MnCC7dnG8mrSs\"",
		"mtime": "2026-08-29T09:04:57.860Z",
		"size": 1988604,
		"path": "../public/Final_logo.png"
	},
	"/assets/profile-DM8SHlOg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1210-O98bdbser4zAKvbPT4WyjMhoVDM\"",
		"mtime": "2026-08-29T09:50:41.133Z",
		"size": 4624,
		"path": "../public/assets/profile-DM8SHlOg.js"
	},
	"/assets/refresh-cw-RYkijZUc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"137-tInALJJBrZewdciKklgSTMaxJ54\"",
		"mtime": "2026-08-29T09:50:41.135Z",
		"size": 311,
		"path": "../public/assets/refresh-cw-RYkijZUc.js"
	},
	"/assets/public-apis-Cj66Vm1x.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"61df-wscHTMFY+qgGb4VQCWMSA2ijc6M\"",
		"mtime": "2026-08-29T09:50:41.133Z",
		"size": 25055,
		"path": "../public/assets/public-apis-Cj66Vm1x.js"
	},
	"/assets/schemes-FrvHIEB_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"29f1-0ts6QMWD2boTREmwTDYMAo9P06E\"",
		"mtime": "2026-08-29T09:50:41.136Z",
		"size": 10737,
		"path": "../public/assets/schemes-FrvHIEB_.js"
	},
	"/assets/sparkles-DvLcyTKC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e4-4HRhRUay4ihPOYaCMimpdlEkGCQ\"",
		"mtime": "2026-08-29T09:50:41.137Z",
		"size": 484,
		"path": "../public/assets/sparkles-DvLcyTKC.js"
	},
	"/assets/routes-Bzis8btr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17e9-McS9IyDAOVjb2LFsro+INKU1WEw\"",
		"mtime": "2026-08-29T09:50:41.136Z",
		"size": 6121,
		"path": "../public/assets/routes-Bzis8btr.js"
	},
	"/assets/stability-DaFN60Zj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"159f-TMvHwU2zOk+rHoGStitGieDuwWQ\"",
		"mtime": "2026-08-29T09:50:41.140Z",
		"size": 5535,
		"path": "../public/assets/stability-DaFN60Zj.js"
	},
	"/assets/support-Cmzm78mD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c0-XkGrS0r5hRwf7XqRofySo1GAAuw\"",
		"mtime": "2026-08-29T09:50:41.140Z",
		"size": 1216,
		"path": "../public/assets/support-Cmzm78mD.js"
	},
	"/assets/today-Brw_hWj8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"28c-YyQuzBnySQyrfc5yIpxnvttbpnE\"",
		"mtime": "2026-08-29T09:50:41.140Z",
		"size": 652,
		"path": "../public/assets/today-Brw_hWj8.js"
	},
	"/assets/send-F3Qs7unP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"118-9fewLW76izT+HeK9nSDrCRRsQfg\"",
		"mtime": "2026-08-29T09:50:41.137Z",
		"size": 280,
		"path": "../public/assets/send-F3Qs7unP.js"
	},
	"/assets/user-BC6Q2hj0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"34e-4Vgn4Wu2HkgDAX42MVW+mr+sNqY\"",
		"mtime": "2026-08-29T09:50:41.141Z",
		"size": 846,
		"path": "../public/assets/user-BC6Q2hj0.js"
	},
	"/assets/useQuery-CwvP5TSa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58b1-smQITKqzs7Pv+ovXswSDEg04j00\"",
		"mtime": "2026-08-29T09:50:41.141Z",
		"size": 22705,
		"path": "../public/assets/useQuery-CwvP5TSa.js"
	},
	"/assets/x-U7zHIKsA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-ln6YkC0Qf+GIr1PN0BhmXxolyak\"",
		"mtime": "2026-08-29T09:50:41.142Z",
		"size": 144,
		"path": "../public/assets/x-U7zHIKsA.js"
	},
	"/assets/weather-DGXDOraX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1eff-zt1Mu8XgoNikkeRyemAgrkIZ910\"",
		"mtime": "2026-08-29T09:50:41.142Z",
		"size": 7935,
		"path": "../public/assets/weather-DGXDOraX.js"
	},
	"/assets/volume-x-CHMF8A9_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cd-gYE4WdCYJeg+LuL7nbruSZLz0jY\"",
		"mtime": "2026-08-29T09:50:41.141Z",
		"size": 717,
		"path": "../public/assets/volume-x-CHMF8A9_.js"
	},
	"/assets/styles-1Y-aw0bd.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1c2e8-wt3quBth3M/xBu1+URY+TiEILQQ\"",
		"mtime": "2026-08-29T09:50:41.145Z",
		"size": 115432,
		"path": "../public/assets/styles-1Y-aw0bd.css"
	},
	"/assets/Final_logo-BFl6VCMl.png": {
		"type": "image/png",
		"etag": "\"1e57fc-/EOsEL3X0VEgu8MnCC7dnG8mrSs\"",
		"mtime": "2026-08-29T09:50:41.143Z",
		"size": 1988604,
		"path": "../public/assets/Final_logo-BFl6VCMl.png"
	},
	"/assets/sprout-Ca3VnK1c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"97227-bpgEKAbOqk86XNtkwvVph1WOFsY\"",
		"mtime": "2026-08-29T09:50:41.139Z",
		"size": 619047,
		"path": "../public/assets/sprout-Ca3VnK1c.js"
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

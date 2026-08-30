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
	"/assets/AppShell-BGG4gdg3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4687-80T54SRiOu9lXHO8gINjQ3Jqtos\"",
		"mtime": "2026-08-30T09:58:43.742Z",
		"size": 18055,
		"path": "../public/assets/AppShell-BGG4gdg3.js"
	},
	"/assets/arrow-right-B_w1B1jD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9b-eggaWlTfNWrMl0zQxTmPgm+Qka8\"",
		"mtime": "2026-08-30T09:58:43.746Z",
		"size": 155,
		"path": "../public/assets/arrow-right-B_w1B1jD.js"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"ae-hLVBrSrDdpIw3Xl0dJPRkupPepQ\"",
		"mtime": "2026-08-28T16:41:25.220Z",
		"size": 174,
		"path": "../public/robots.txt"
	},
	"/assets/assistant-Baj78dPr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21cb-6eGbfc826AV6Fevxh3UhFfXXgG4\"",
		"mtime": "2026-08-30T09:58:43.747Z",
		"size": 8651,
		"path": "../public/assets/assistant-Baj78dPr.js"
	},
	"/assets/calendar-yZUtY1PL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f7-BZhBzC3TCoOSlddLmFxmcrxMwls\"",
		"mtime": "2026-08-30T09:58:43.747Z",
		"size": 247,
		"path": "../public/assets/calendar-yZUtY1PL.js"
	},
	"/assets/check-BAP6mxU0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"72-jWR3e91HtNAY7ZY3HgYgI3wjEl0\"",
		"mtime": "2026-08-30T09:58:43.749Z",
		"size": 114,
		"path": "../public/assets/check-BAP6mxU0.js"
	},
	"/assets/circle-check-2u02A1-J.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a8-GCyQHVa/9Rw8kIPS2Fd7TxQqick\"",
		"mtime": "2026-08-30T09:58:43.749Z",
		"size": 168,
		"path": "../public/assets/circle-check-2u02A1-J.js"
	},
	"/assets/farm-C-ivrEla.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7c8-/ZFGY9hRGxJiJ5bTc9wGQixiJJ4\"",
		"mtime": "2026-08-30T09:58:43.750Z",
		"size": 1992,
		"path": "../public/assets/farm-C-ivrEla.js"
	},
	"/assets/cloud-rain-C9idolqv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10e-XCL/Lo8nyOME11x0HEpqksUkhV8\"",
		"mtime": "2026-08-30T09:58:43.749Z",
		"size": 270,
		"path": "../public/assets/cloud-rain-C9idolqv.js"
	},
	"/assets/crop-health-CwooztMz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b5d-vEFEaZOoNmaTlkMXyqxfOg8IGUY\"",
		"mtime": "2026-08-30T09:58:43.750Z",
		"size": 7005,
		"path": "../public/assets/crop-health-CwooztMz.js"
	},
	"/assets/fileRoute-iv4qAibV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f99-6kHVFYrHN5K0G91BkHds4wd25Os\"",
		"mtime": "2026-08-30T09:58:43.750Z",
		"size": 3993,
		"path": "../public/assets/fileRoute-iv4qAibV.js"
	},
	"/assets/FarmerForm-BpZMg-eY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5954-rV81L1kZs7WMaoFlBH4pOQk1X4U\"",
		"mtime": "2026-08-30T09:58:43.744Z",
		"size": 22868,
		"path": "../public/assets/FarmerForm-BpZMg-eY.js"
	},
	"/assets/help-E3V3K6tc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"124-1P8EKcSMx9sgUA6S8ILiWGYubOQ\"",
		"mtime": "2026-08-30T09:58:43.750Z",
		"size": 292,
		"path": "../public/assets/help-E3V3K6tc.js"
	},
	"/assets/i18n-B43GIXDJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"117fd-VCYW4AxuctAEWO1X9T0G5ec6E5Y\"",
		"mtime": "2026-08-30T09:58:43.754Z",
		"size": 71677,
		"path": "../public/assets/i18n-B43GIXDJ.js"
	},
	"/assets/home-DgJqmF7g.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1aaf-SSjBCNMGrU5bBVl0I7L5SCr/jmA\"",
		"mtime": "2026-08-30T09:58:43.754Z",
		"size": 6831,
		"path": "../public/assets/home-DgJqmF7g.js"
	},
	"/assets/login-7ux66fQn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e97-ehxLWQiBVpnN7bAGOHdqQNHljJE\"",
		"mtime": "2026-08-30T09:58:43.755Z",
		"size": 7831,
		"path": "../public/assets/login-7ux66fQn.js"
	},
	"/assets/map-pin-BK1S2RVR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f9-iPPoYHCyMxo0+ScK6+faywoRvCc\"",
		"mtime": "2026-08-30T09:58:43.757Z",
		"size": 249,
		"path": "../public/assets/map-pin-BK1S2RVR.js"
	},
	"/assets/loan-B8FQy1xE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6e2c-qwgJNR9VxKI67Ph5uSTuKjlN6kE\"",
		"mtime": "2026-08-30T09:58:43.755Z",
		"size": 28204,
		"path": "../public/assets/loan-B8FQy1xE.js"
	},
	"/assets/market-Bm8TMOTM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d09-E0kD1yiwfRuap0cDEboGTXNFBCg\"",
		"mtime": "2026-08-30T09:58:43.757Z",
		"size": 3337,
		"path": "../public/assets/market-Bm8TMOTM.js"
	},
	"/assets/india-map-eYDK-r-R.png": {
		"type": "image/png",
		"etag": "\"1fcc6-Ha2pM/AU0e0vnJCw1n+0BPSRc+I\"",
		"mtime": "2026-08-30T09:58:43.803Z",
		"size": 130246,
		"path": "../public/assets/india-map-eYDK-r-R.png"
	},
	"/assets/index-BXjNyeVF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5dc6a-HXXbxmRZyqI5er8AuwbXLpUG8X8\"",
		"mtime": "2026-08-30T09:58:43.742Z",
		"size": 384106,
		"path": "../public/assets/index-BXjNyeVF.js"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"1e57fc-/EOsEL3X0VEgu8MnCC7dnG8mrSs\"",
		"mtime": "2026-08-29T09:04:57.860Z",
		"size": 1988604,
		"path": "../public/favicon.png"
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
	"/assets/Final_logo-BFl6VCMl.png": {
		"type": "image/png",
		"etag": "\"1e57fc-/EOsEL3X0VEgu8MnCC7dnG8mrSs\"",
		"mtime": "2026-08-30T09:58:43.802Z",
		"size": 1988604,
		"path": "../public/assets/Final_logo-BFl6VCMl.png"
	},
	"/assets/mic-off-Do-unvnc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d8-YeFLZINC1MtrMGYSOq2vEmR30gI\"",
		"mtime": "2026-08-30T09:58:43.759Z",
		"size": 472,
		"path": "../public/assets/mic-off-Do-unvnc.js"
	},
	"/assets/onboarding-BZv4GYsk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-TC2tZC0JZX6dJqxlD6J6XFJLa2s\"",
		"mtime": "2026-08-30T09:58:43.764Z",
		"size": 144,
		"path": "../public/assets/onboarding-BZv4GYsk.js"
	},
	"/assets/profile-D7tEcBEn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1233-vXgnGyhlYRj/YlIT9z8z9Y8xGGk\"",
		"mtime": "2026-08-30T09:58:43.768Z",
		"size": 4659,
		"path": "../public/assets/profile-D7tEcBEn.js"
	},
	"/assets/routes-CzfiCxrV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1840-mDvtm0jlDRYT1+zPluAwqFnLwO4\"",
		"mtime": "2026-08-30T09:58:43.771Z",
		"size": 6208,
		"path": "../public/assets/routes-CzfiCxrV.js"
	},
	"/assets/public-apis-DYS0wkye.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bf57-BqGSGPy4MXQIz7AVublEDjhAiqQ\"",
		"mtime": "2026-08-30T09:58:43.768Z",
		"size": 48983,
		"path": "../public/assets/public-apis-DYS0wkye.js"
	},
	"/assets/notifications-CCoYZBkN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b8-Zhi932rrdU3gAkEdUbSHLCvqUcU\"",
		"mtime": "2026-08-30T09:58:43.759Z",
		"size": 696,
		"path": "../public/assets/notifications-CCoYZBkN.js"
	},
	"/assets/schemes-zbT_RHsc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"29a8-AooRi362A/8zGNoL/Axu9FsO8H0\"",
		"mtime": "2026-08-30T09:58:43.771Z",
		"size": 10664,
		"path": "../public/assets/schemes-zbT_RHsc.js"
	},
	"/assets/send-unARqbZ_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"118-SUWJguwYLFBWTHccRTEMgnXXcMI\"",
		"mtime": "2026-08-30T09:58:43.783Z",
		"size": 280,
		"path": "../public/assets/send-unARqbZ_.js"
	},
	"/assets/stability-CXa4ZZMx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16c4-fH22+15Apbwamiaprvgr0QIdVO0\"",
		"mtime": "2026-08-30T09:58:43.790Z",
		"size": 5828,
		"path": "../public/assets/stability-CXa4ZZMx.js"
	},
	"/assets/refresh-cw-BNaep8Td.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"137-tiwVKYQIYwGycGk2Fvzq/HFgviA\"",
		"mtime": "2026-08-30T09:58:43.771Z",
		"size": 311,
		"path": "../public/assets/refresh-cw-BNaep8Td.js"
	},
	"/assets/support-Bxxf3_P-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c0-Z5Dd4LFfl/mYJNMLf4ejiJ95liE\"",
		"mtime": "2026-08-30T09:58:43.792Z",
		"size": 1216,
		"path": "../public/assets/support-Bxxf3_P-.js"
	},
	"/assets/sparkles-D_ekaKvT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e4-c5YmA7easboLWxeQRcTZ+HHuT7o\"",
		"mtime": "2026-08-30T09:58:43.790Z",
		"size": 484,
		"path": "../public/assets/sparkles-D_ekaKvT.js"
	},
	"/assets/user-U_PFUGFQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"34e-Nvq39FAssD6jg42OVD/d3PxLoPQ\"",
		"mtime": "2026-08-30T09:58:43.797Z",
		"size": 846,
		"path": "../public/assets/user-U_PFUGFQ.js"
	},
	"/assets/weather-BFED9cxz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2012-WTHiyFpL911UpPqJkMsYXiTQ5p8\"",
		"mtime": "2026-08-30T09:58:43.798Z",
		"size": 8210,
		"path": "../public/assets/weather-BFED9cxz.js"
	},
	"/assets/volume-x-CNX1ERYa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cd-/zLbmKcygjcHvYdob69otzHr8g8\"",
		"mtime": "2026-08-30T09:58:43.798Z",
		"size": 717,
		"path": "../public/assets/volume-x-CNX1ERYa.js"
	},
	"/assets/x-eSijI7wO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-Hb2dfAbObvdWRq47XSf68HMjZuM\"",
		"mtime": "2026-08-30T09:58:43.800Z",
		"size": 144,
		"path": "../public/assets/x-eSijI7wO.js"
	},
	"/assets/useQuery-DEfQPOtM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"58b1-L3ghuEH+UXBFpDEiEZD9E+BvaUM\"",
		"mtime": "2026-08-30T09:58:43.792Z",
		"size": 22705,
		"path": "../public/assets/useQuery-DEfQPOtM.js"
	},
	"/assets/styles-BXQ8PlIW.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1d3f3-aHK/qFOdJy1VqwgJrMXWjXSfKSc\"",
		"mtime": "2026-08-30T09:58:43.803Z",
		"size": 119795,
		"path": "../public/assets/styles-BXQ8PlIW.css"
	},
	"/assets/sprout-CgjvnLdA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"96cd4-pcWg376SitTQNGHIJ9UJ5XEbXQI\"",
		"mtime": "2026-08-30T09:58:43.790Z",
		"size": 617684,
		"path": "../public/assets/sprout-CgjvnLdA.js"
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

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
	"/assets/advisories-e6kN_FfQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1545-Whvd+zgwREnurKEWVY5fyAq1MDQ\"",
		"mtime": "2026-08-30T10:36:43.317Z",
		"size": 5445,
		"path": "../public/assets/advisories-e6kN_FfQ.js"
	},
	"/assets/alerts-DlOc_Cdk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13fc-Ch6M+FhM/Gm9HnRrNvN1c8LxhTU\"",
		"mtime": "2026-08-30T10:36:43.318Z",
		"size": 5116,
		"path": "../public/assets/alerts-DlOc_Cdk.js"
	},
	"/assets/analytics-Bi6hgY7r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12e6-WLbb1n2tPAVA4ZmLL9AD7u2TGjA\"",
		"mtime": "2026-08-30T10:36:43.319Z",
		"size": 4838,
		"path": "../public/assets/analytics-Bi6hgY7r.js"
	},
	"/assets/AppShell-DtWFTSSX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2649-F+4Z6vZlTHKcTdsxyQ2fdyqo628\"",
		"mtime": "2026-08-30T10:36:43.315Z",
		"size": 9801,
		"path": "../public/assets/AppShell-DtWFTSSX.js"
	},
	"/assets/assistant-zbz-0hrG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"169d-SVKExO5PzOaJrENRxzD3vgIP91c\"",
		"mtime": "2026-08-30T10:36:43.320Z",
		"size": 5789,
		"path": "../public/assets/assistant-zbz-0hrG.js"
	},
	"/assets/calendar-CPEX5t0M.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f4-bM+nOzIeUTopRy6tmnFBaEVRcSQ\"",
		"mtime": "2026-08-30T10:36:43.321Z",
		"size": 244,
		"path": "../public/assets/calendar-CPEX5t0M.js"
	},
	"/assets/check-DiG-dVcn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6f-YTmp87mJLKNDlpmTDwTRKOKB7Cs\"",
		"mtime": "2026-08-30T10:36:43.321Z",
		"size": 111,
		"path": "../public/assets/check-DiG-dVcn.js"
	},
	"/assets/circle-check-D7DBA8G9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-dUvZZUQVkVm8+RmUa8mAcH40Ego\"",
		"mtime": "2026-08-30T10:36:43.322Z",
		"size": 165,
		"path": "../public/assets/circle-check-D7DBA8G9.js"
	},
	"/assets/arrow-right-D4RSM1VB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"98-CVsufRZPz4zzlt5ZuUhxE+bcLms\"",
		"mtime": "2026-08-30T10:36:43.319Z",
		"size": 152,
		"path": "../public/assets/arrow-right-D4RSM1VB.js"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"ae-hLVBrSrDdpIw3Xl0dJPRkupPepQ\"",
		"mtime": "2026-08-28T16:41:25.220Z",
		"size": 174,
		"path": "../public/robots.txt"
	},
	"/assets/crop-health-QwubFGa-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b9e-DacQDDwe8vMRlFaE6OgwHExLD7U\"",
		"mtime": "2026-08-30T10:36:43.324Z",
		"size": 7070,
		"path": "../public/assets/crop-health-QwubFGa-.js"
	},
	"/assets/cloud-rain-C28l_Wx9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10b-Fts2xfEztbRKWQwaxK1Qp/6GD48\"",
		"mtime": "2026-08-30T10:36:43.323Z",
		"size": 267,
		"path": "../public/assets/cloud-rain-C28l_Wx9.js"
	},
	"/assets/dashboard-zD2CUXM4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"66e8-lYSjYyOFVxwEEvVL5cpnNmX3PtA\"",
		"mtime": "2026-08-30T10:36:43.325Z",
		"size": 26344,
		"path": "../public/assets/dashboard-zD2CUXM4.js"
	},
	"/assets/farm-CB1qsuua.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"801-XQcZKrVaxpK6jWbKjLia2Yph6JM\"",
		"mtime": "2026-08-30T10:36:43.325Z",
		"size": 2049,
		"path": "../public/assets/farm-CB1qsuua.js"
	},
	"/assets/FarmerLoginPortal-BhAW30yW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c3e-D0pVmj5RlUSBKgR4KfziNCEATbM\"",
		"mtime": "2026-08-30T10:36:43.317Z",
		"size": 7230,
		"path": "../public/assets/FarmerLoginPortal-BhAW30yW.js"
	},
	"/assets/FarmerForm-DDJhv-Fr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"35ab-y/EwY3WznVWeNmX9P3ln+rO8uek\"",
		"mtime": "2026-08-30T10:36:43.316Z",
		"size": 13739,
		"path": "../public/assets/FarmerForm-DDJhv-Fr.js"
	},
	"/assets/farmers-y5-OW1mI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fdc-je96JBpqzDogW6ZzzUK/neLVs3w\"",
		"mtime": "2026-08-30T10:36:43.326Z",
		"size": 4060,
		"path": "../public/assets/farmers-y5-OW1mI.js"
	},
	"/assets/help-DGLUbZK2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"275-FNxdtt3C7FOPeA0I16/Lz1FP3TE\"",
		"mtime": "2026-08-30T10:36:43.327Z",
		"size": 629,
		"path": "../public/assets/help-DGLUbZK2.js"
	},
	"/assets/home-B0FWei4f.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1af0-vf2T0ZYymdoIgk71Ffq8yH2hybk\"",
		"mtime": "2026-08-30T10:36:43.328Z",
		"size": 6896,
		"path": "../public/assets/home-B0FWei4f.js"
	},
	"/assets/i18n-Dt3veRAa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11700-iWKJLv93rb8XXBcy4gDYuajh+pk\"",
		"mtime": "2026-08-30T10:36:43.329Z",
		"size": 71424,
		"path": "../public/assets/i18n-Dt3veRAa.js"
	},
	"/assets/index-DtGOXP3_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"debea-iGnKzBOsZH8dr++k8Nu2JTY2wYg\"",
		"mtime": "2026-08-30T10:36:43.315Z",
		"size": 912362,
		"path": "../public/assets/index-DtGOXP3_.js"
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
	"/assets/interventions-CxsOAVN1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e4a-LqLFbOCb+2dToXe6UEXaBuxTqdg\"",
		"mtime": "2026-08-30T10:36:43.335Z",
		"size": 3658,
		"path": "../public/assets/interventions-CxsOAVN1.js"
	},
	"/assets/kit-DW9Wz9l2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7ea3-WYerrGv14ZgABxHfg5v4E+sQY7A\"",
		"mtime": "2026-08-30T10:36:43.337Z",
		"size": 32419,
		"path": "../public/assets/kit-DW9Wz9l2.js"
	},
	"/assets/locationData-CR6sA6Lk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"23a4-unIUnZSSbTrx9lZP1v5WzajcpbA\"",
		"mtime": "2026-08-30T10:36:43.341Z",
		"size": 9124,
		"path": "../public/assets/locationData-CR6sA6Lk.js"
	},
	"/assets/log-in-DxpS2Und.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14a-F1pvCC1N6ddw8jY2G6eVUTe5oF0\"",
		"mtime": "2026-08-30T10:36:43.342Z",
		"size": 330,
		"path": "../public/assets/log-in-DxpS2Und.js"
	},
	"/assets/login-BhA_76n-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-KrWY1gIev6TQU8HmCpq9G6Y1myU\"",
		"mtime": "2026-08-30T10:36:43.343Z",
		"size": 83,
		"path": "../public/assets/login-BhA_76n-.js"
	},
	"/assets/loan-1aNKEe_V.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6e67-yuhSfHhLoAztNHMP/TgAPCrZjls\"",
		"mtime": "2026-08-30T10:36:43.339Z",
		"size": 28263,
		"path": "../public/assets/loan-1aNKEe_V.js"
	},
	"/assets/map-BTmN4Kxd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2142-bGvK5LSkyd0GnaMIy+zZfE3rLdc\"",
		"mtime": "2026-08-30T10:36:43.344Z",
		"size": 8514,
		"path": "../public/assets/map-BTmN4Kxd.js"
	},
	"/assets/login-BWwRExNy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4346-dGKs8QEQZhg/oTOq4c9YWrupchE\"",
		"mtime": "2026-08-30T10:36:43.342Z",
		"size": 17222,
		"path": "../public/assets/login-BWwRExNy.js"
	},
	"/assets/map-pin-ExdHmUt4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f6-A6nBG7HLMByTYRQHDUjVoxvQ7sM\"",
		"mtime": "2026-08-30T10:36:43.347Z",
		"size": 246,
		"path": "../public/assets/map-pin-ExdHmUt4.js"
	},
	"/assets/mic-off-DOhHHj_H.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d5-aJAUJKz5G2DhdDGGhDQEQ5AMVvI\"",
		"mtime": "2026-08-30T10:36:43.348Z",
		"size": 469,
		"path": "../public/assets/mic-off-DOhHHj_H.js"
	},
	"/assets/market-DcoeoKuG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d47-Bfurnsgf/hlHY/jBC82AdZq5DsM\"",
		"mtime": "2026-08-30T10:36:43.347Z",
		"size": 3399,
		"path": "../public/assets/market-DcoeoKuG.js"
	},
	"/assets/notifications-C7g2dAVo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2f1-6FnfDmMoS7/iZN758SUI9Fk8Frk\"",
		"mtime": "2026-08-30T10:36:43.348Z",
		"size": 753,
		"path": "../public/assets/notifications-C7g2dAVo.js"
	},
	"/assets/onboarding-DCwMqYZZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9f-0Tv6XIWf08BWahsLgGcFfhJc7Rs\"",
		"mtime": "2026-08-30T10:36:43.349Z",
		"size": 159,
		"path": "../public/assets/onboarding-DCwMqYZZ.js"
	},
	"/assets/india-map-eYDK-r-R.png": {
		"type": "image/png",
		"etag": "\"1fcc6-Ha2pM/AU0e0vnJCw1n+0BPSRc+I\"",
		"mtime": "2026-08-30T10:36:43.366Z",
		"size": 130246,
		"path": "../public/assets/india-map-eYDK-r-R.png"
	},
	"/assets/phone-DQxOxGX0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"135-sz/AF97csDSILf474/wT9iKoECU\"",
		"mtime": "2026-08-30T10:36:43.350Z",
		"size": 309,
		"path": "../public/assets/phone-DQxOxGX0.js"
	},
	"/assets/phone-call-Dr2RWQQf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19a-nfA2KU/3E2yOACM80CRw3f1zkME\"",
		"mtime": "2026-08-30T10:36:43.350Z",
		"size": 410,
		"path": "../public/assets/phone-call-Dr2RWQQf.js"
	},
	"/assets/profile-CksCj6C8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"123d-tWJzQ3nMIznrV8EcHWcBwnPbTYY\"",
		"mtime": "2026-08-30T10:36:43.351Z",
		"size": 4669,
		"path": "../public/assets/profile-CksCj6C8.js"
	},
	"/assets/refresh-cw-Bpim7W6u.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"134-qCWj7z7Mb8Ov93B1vlvjvMjEYQI\"",
		"mtime": "2026-08-30T10:36:43.352Z",
		"size": 308,
		"path": "../public/assets/refresh-cw-Bpim7W6u.js"
	},
	"/assets/public-apis-Ce-HX6H8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bebe-CEwHMgDwfIxUviDUVTuXLIuXTjg\"",
		"mtime": "2026-08-30T10:36:43.352Z",
		"size": 48830,
		"path": "../public/assets/public-apis-Ce-HX6H8.js"
	},
	"/assets/profile-BQcSh4Oc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12a4-pJOII6dQqPA0rpEPm7KoKIG1XdI\"",
		"mtime": "2026-08-30T10:36:43.351Z",
		"size": 4772,
		"path": "../public/assets/profile-BQcSh4Oc.js"
	},
	"/assets/Final_logo-BFl6VCMl.png": {
		"type": "image/png",
		"etag": "\"1e57fc-/EOsEL3X0VEgu8MnCC7dnG8mrSs\"",
		"mtime": "2026-08-30T10:36:43.365Z",
		"size": 1988604,
		"path": "../public/assets/Final_logo-BFl6VCMl.png"
	},
	"/assets/routes-BXL0EsdL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18ca-A7uY0c1MozBE/Iz9u2I5q97CTOU\"",
		"mtime": "2026-08-30T10:36:43.353Z",
		"size": 6346,
		"path": "../public/assets/routes-BXL0EsdL.js"
	},
	"/assets/send-64QpgJw6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"115-uYU3ZSzWEx2GvlakXERhAFBBI4c\"",
		"mtime": "2026-08-30T10:36:43.354Z",
		"size": 277,
		"path": "../public/assets/send-64QpgJw6.js"
	},
	"/assets/schemes-HxMElrxG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2869-w5hTyLjRdKOIBg5trjXc3X6Yu6M\"",
		"mtime": "2026-08-30T10:36:43.354Z",
		"size": 10345,
		"path": "../public/assets/schemes-HxMElrxG.js"
	},
	"/assets/sparkles-CyAyaWEN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e1-7kbclT1O2l8tQfy3PBaV/vplHhM\"",
		"mtime": "2026-08-30T10:36:43.355Z",
		"size": 481,
		"path": "../public/assets/sparkles-CyAyaWEN.js"
	},
	"/assets/sprout-BNqPG4v8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"128-LPb8+mIhYCXIy6jtODfxHAxj8xU\"",
		"mtime": "2026-08-30T10:36:43.355Z",
		"size": 296,
		"path": "../public/assets/sprout-BNqPG4v8.js"
	},
	"/assets/stability-65YYnTqQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1731-kn9Gxmw+MIEtjiyAIKtNsNMhzvA\"",
		"mtime": "2026-08-30T10:36:43.356Z",
		"size": 5937,
		"path": "../public/assets/stability-65YYnTqQ.js"
	},
	"/assets/support-CA-5_ZDB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4fe-uX4PcVE9kPIKLGWJeVYKIu5FUys\"",
		"mtime": "2026-08-30T10:36:43.356Z",
		"size": 1278,
		"path": "../public/assets/support-CA-5_ZDB.js"
	},
	"/assets/triangle-alert-BkF4LOJu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fc-kY0s/3GwkZqfQ3FqqW3em6JgHEw\"",
		"mtime": "2026-08-30T10:36:43.357Z",
		"size": 252,
		"path": "../public/assets/triangle-alert-BkF4LOJu.js"
	},
	"/assets/useQuery-DreoLF5r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f78-Vz1hXd3Q94/lnABG4tWrB2xwZvo\"",
		"mtime": "2026-08-30T10:36:43.357Z",
		"size": 8056,
		"path": "../public/assets/useQuery-DreoLF5r.js"
	},
	"/assets/useRouter-Dpb7RwMI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2144-OAWOWZt+i/sSs5fMTIk74KvSiew\"",
		"mtime": "2026-08-30T10:36:43.361Z",
		"size": 8516,
		"path": "../public/assets/useRouter-Dpb7RwMI.js"
	},
	"/assets/weather-BjnwzvXM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2053-DnaPGsn/dXz4O1btkaTQjyppk7Q\"",
		"mtime": "2026-08-30T10:36:43.364Z",
		"size": 8275,
		"path": "../public/assets/weather-BjnwzvXM.js"
	},
	"/assets/user-DJXdN0T5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b7-ZnmcFTCIelDgaZXeAx6FEtmtEmU\"",
		"mtime": "2026-08-30T10:36:43.362Z",
		"size": 183,
		"path": "../public/assets/user-DJXdN0T5.js"
	},
	"/assets/volume-x-BSl7saKE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ca-ryCumFegGG555gmR5QVuma1CJNU\"",
		"mtime": "2026-08-30T10:36:43.363Z",
		"size": 714,
		"path": "../public/assets/volume-x-BSl7saKE.js"
	},
	"/assets/styles-CZbd6TL-.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1d00e-ByQ8A5uEA4+jEidV29F7zVKtYVI\"",
		"mtime": "2026-08-30T10:36:43.367Z",
		"size": 118798,
		"path": "../public/assets/styles-CZbd6TL-.css"
	},
	"/Final_logo.png": {
		"type": "image/png",
		"etag": "\"1e57fc-/EOsEL3X0VEgu8MnCC7dnG8mrSs\"",
		"mtime": "2026-08-29T09:04:57.860Z",
		"size": 1988604,
		"path": "../public/Final_logo.png"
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

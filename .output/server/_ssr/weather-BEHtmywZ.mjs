import { n as __toESM } from "../_runtime.mjs";
import { i as require_react, r as require_jsx_runtime, t as useQuery } from "../_libs/react+tanstack__react-query.mjs";
import { f as useFarmer } from "./FarmerContext-8vVIR9Kd.mjs";
import { c as StatusPill, n as Btn, r as Card, t as ActionList } from "./kit-B05MI05i.mjs";
import { n as translate, r as translateDynamicSentence, t as getLanguageCode } from "./i18n-DNPb21w9.mjs";
import { $ as CloudRain, D as Navigation, Y as Droplets, b as RefreshCw, d as Thermometer, i as Volume2, j as MapPin, n as Wind, r as VolumeX } from "../_libs/lucide-react.mjs";
import { t as FarmerShell } from "./AppShell-WzmiNezm.mjs";
import { f as stopSpeaking, s as getLiveWeatherAdvisory, u as speakText } from "./public-apis-BljKSBHi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/weather-BEHtmywZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Weather() {
	const { farmer } = useFarmer();
	const lang = farmer.language;
	const defaultLoc = farmer.district && farmer.state ? `${farmer.district}, ${farmer.state}` : "Kolhapur, Maharashtra";
	const [selectedLocName, setSelectedLocName] = (0, import_react.useState)(defaultLoc);
	const [customCoords, setCustomCoords] = (0, import_react.useState)({});
	const [isSpeaking, setIsSpeaking] = (0, import_react.useState)(false);
	const { data: weather, isLoading, isFetching, refetch } = useQuery({
		queryKey: [
			"liveWeather",
			selectedLocName,
			customCoords.lat,
			customCoords.lon
		],
		queryFn: () => getLiveWeatherAdvisory(selectedLocName, customCoords.lat, customCoords.lon),
		staleTime: 9e5
	});
	const handleUseGPS = () => {
		if (!navigator.geolocation) {
			alert("GPS location is not supported on this device.");
			return;
		}
		navigator.geolocation.getCurrentPosition((pos) => {
			setSelectedLocName("My Farm GPS Location");
			setCustomCoords({
				lat: pos.coords.latitude,
				lon: pos.coords.longitude
			});
		}, () => {
			alert("Could not fetch GPS location. Showing registered location weather.");
		});
	};
	const handleSpeak = () => {
		if (isSpeaking) {
			stopSpeaking();
			setIsSpeaking(false);
			return;
		}
		if (!weather) return;
		setIsSpeaking(true);
		const lang = farmer.language;
		const updatePrefix = translate("Weather", lang);
		const tempLabel = translate("Temperature", lang);
		const humidityLabel = translate("Humidity", lang);
		const transHeadline = translateDynamicSentence(weather.headline, lang);
		const transActions = weather.actions.map((a) => translateDynamicSentence(a, lang)).join(". ");
		const speechScript = `${updatePrefix} ${weather.locationName.split(",")[0]}. ${transHeadline}. ${tempLabel}: ${weather.currentTemp}, ${humidityLabel}: ${weather.humidity}. ${transActions}`;
		const speakLang = getLanguageCode(lang);
		speakText(speechScript, speakLang, () => {
			setIsSpeaking(false);
		});
	};
	(0, import_react.useEffect)(() => {
		return () => {
			stopSpeaking();
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FarmerShell, {
		title: translate("What This Means for Your Farm", lang),
		subtitle: translate("Live weather to action", lang),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-card border border-border p-4 shadow-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 text-primary" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
						children: [translate("Location", lang), ":"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: selectedLocName,
						onChange: (e) => {
							setSelectedLocName(e.target.value);
							setCustomCoords({});
						},
						placeholder: "Enter district/city (e.g. Ludhiana, Punjab)",
						className: "rounded-xl border border-input bg-background px-3 py-1.5 text-sm font-semibold text-foreground outline-none focus:ring-2 focus:ring-ring min-w-[200px]"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: handleUseGPS,
						title: "Use current GPS location",
						className: "inline-flex items-center gap-1 rounded-xl bg-secondary px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary/80",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, { className: "h-3.5 w-3.5 text-primary" }), " GPS"]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					variant: isSpeaking ? "gold" : "outline",
					onClick: handleSpeak,
					className: "py-2 px-3 text-xs",
					children: isSpeaking ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-4 w-4 animate-pulse text-earth" }),
						" ",
						translate("Stop Audio", lang)
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-4 w-4 text-primary" }),
						" 🎙️ ",
						translate("Listen to Advice", lang)
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => refetch(),
					disabled: isFetching,
					title: "Refresh Live Weather API",
					className: "rounded-xl border border-border p-2 text-muted-foreground hover:bg-secondary active:scale-95 disabled:opacity-50",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-4 w-4 ${isFetching ? "animate-spin text-primary" : ""}` })
				})]
			})]
		}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "flex items-center justify-center p-12 text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-8 w-8 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "ml-3 font-semibold text-foreground",
				children: translate("Fetching live weather data from Open-Meteo API...", lang)
			})]
		}) : weather ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "bg-hero text-primary-foreground relative overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground/70",
							children: [
								translate("Live Forecast", lang),
								" · ",
								weather.locationName.split(",")[0]
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full bg-primary-foreground/20 px-3 py-0.5 text-xs font-bold text-primary-foreground",
							children: "🟢 Live Open-Meteo Feed"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 font-display text-2xl font-bold sm:text-3xl leading-snug",
						children: translateDynamicSentence(weather.headline, lang)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap items-center gap-4 text-sm font-medium text-primary-foreground/90",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1.5 rounded-lg bg-black/15 px-2.5 py-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Thermometer, { className: "h-4 w-4 text-accent" }),
									" ",
									weather.currentTemp,
									" ",
									translate("now", lang)
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1.5 rounded-lg bg-black/15 px-2.5 py-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "h-4 w-4 text-blue-200" }),
									" ",
									weather.rainProbability,
									"% ",
									translate("rain chance", lang)
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1.5 rounded-lg bg-black/15 px-2.5 py-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Droplets, { className: "h-4 w-4 text-cyan-200" }),
									" ",
									weather.humidity,
									" ",
									translate("humidity", lang)
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1.5 rounded-lg bg-black/15 px-2.5 py-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wind, { className: "h-4 w-4 text-emerald-200" }),
									" ",
									weather.windSpeed,
									" ",
									translate("winds", lang)
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 grid gap-5 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "font-display text-lg font-bold text-foreground",
						children: ["🚜 ", translate("Field Actions for Next 24-48 Hours", lang)]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: translate("Calculated dynamically from rain probability and wind speeds.", lang)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionList, { items: weather.actions.map((action) => translateDynamicSentence(action, lang)) })
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "font-display text-lg font-bold text-foreground",
						children: ["🕒 ", translate("Best Activity Windows", lang)]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: translate("Optimal times for spraying, irrigation, and field work.", lang)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 space-y-3 text-sm",
						children: weather.activityWindows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3 rounded-xl bg-secondary/60 px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-foreground",
									children: translate(r.act, lang)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: translateDynamicSentence(r.win, lang)
								}),
								r.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-muted-foreground/80 italic mt-0.5",
									children: translateDynamicSentence(r.reason, lang)
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
								status: r.s,
								children: r.s === "safe" ? translate("Good", lang) : r.s === "attention" ? translate("Wait", lang) : translate("Avoid", lang)
							})]
						}, r.act))
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "mt-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-bold text-foreground",
						children: translate("Next 5 Days Outlook", lang)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground",
						children: translate("Updated in real-time", lang)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid gap-3 sm:grid-cols-5",
					children: weather.days.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-secondary/60 p-4 text-center border border-border/40",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
								children: translate(d.day, lang)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-muted-foreground/70",
								children: d.date
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-display text-xl font-bold text-foreground",
								children: d.temp
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-semibold text-primary mt-0.5",
								children: ["🌧️ ", d.rain]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs text-muted-foreground font-medium",
								children: translateDynamicSentence(d.note, lang)
							})
						]
					}, d.day))
				})]
			})
		] }) : null]
	});
}
//#endregion
export { Weather as component };

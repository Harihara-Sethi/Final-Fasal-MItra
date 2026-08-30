import { n as __toESM } from "../_runtime.mjs";
import { i as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { f as useFarmer, s as nearbyAlerts } from "./FarmerContext-8vVIR9Kd.mjs";
import { c as StatusPill, n as Btn, r as Card, t as ActionList } from "./kit-B05MI05i.mjs";
import { n as translate, r as translateDynamicSentence, t as getLanguageCode } from "./i18n-DNPb21w9.mjs";
import { I as LoaderCircle, O as Mic, i as Volume2, k as MicOff, l as Upload, m as Sparkles, r as VolumeX, st as Camera } from "../_libs/lucide-react.mjs";
import { t as FarmerShell } from "./AppShell-WzmiNezm.mjs";
import { c as isPlantImage, d as startSpeechRecognition, f as stopSpeaking, l as isSpeechRecognitionSupported, r as diagnoseCropLeafWithAI, u as speakText } from "./public-apis-BljKSBHi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/crop-health-xMJhvz3V.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CropHealth() {
	const { farmer } = useFarmer();
	const lang = farmer.language;
	const [diagnosis, setDiagnosis] = (0, import_react.useState)(null);
	const [imagePreview, setImagePreview] = (0, import_react.useState)(null);
	const [voiceText, setVoiceText] = (0, import_react.useState)("");
	const [isAnalyzing, setIsAnalyzing] = (0, import_react.useState)(false);
	const [isListening, setIsListening] = (0, import_react.useState)(false);
	const [isSpeaking, setIsSpeaking] = (0, import_react.useState)(false);
	const fileInputRef = (0, import_react.useRef)(null);
	const stopListeningRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		return () => {
			stopSpeaking();
			if (stopListeningRef.current) stopListeningRef.current();
		};
	}, []);
	const handleImageUpload = (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		const reader = new FileReader();
		reader.onload = async (event) => {
			const base64 = event.target?.result;
			setImagePreview(base64);
			runDiagnosis(base64, voiceText);
		};
		reader.readAsDataURL(file);
	};
	const runDiagnosis = async (base64Img, description) => {
		setIsAnalyzing(true);
		try {
			if (!await isPlantImage(base64Img)) {
				alert("Uploaded image does not appear to be a plant leaf. Please upload a clear leaf photo.");
				setIsAnalyzing(false);
				return;
			}
			const res = await diagnoseCropLeafWithAI(base64Img, description);
			setDiagnosis(res);
		} catch (err) {
			console.error(err);
		} finally {
			setIsAnalyzing(false);
		}
	};
	const handleVoiceInput = () => {
		if (isListening) {
			if (stopListeningRef.current) {
				stopListeningRef.current();
				stopListeningRef.current = null;
			}
			setIsListening(false);
			return;
		}
		if (!isSpeechRecognitionSupported()) {
			alert("Speech recognition is not supported on this browser.");
			return;
		}
		const speakLang = getLanguageCode(lang);
		const stopFn = startSpeechRecognition((transcript) => {
			setVoiceText(transcript);
			runDiagnosis(imagePreview || "demo", transcript);
		}, (listening) => {
			setIsListening(listening);
		}, speakLang);
		stopListeningRef.current = stopFn;
	};
	const handleSpeakDiagnosis = () => {
		if (isSpeaking) {
			stopSpeaking();
			setIsSpeaking(false);
			return;
		}
		if (!diagnosis) return;
		setIsSpeaking(true);
		const diagnosisLabel = translate("Diagnosis", lang);
		const actionsLabel = translate("Recommended actions", lang);
		const speechText = `${diagnosisLabel}: ${translateDynamicSentence(diagnosis.diagnosis, lang)}. ${translateDynamicSentence(diagnosis.summary, lang)}. ${actionsLabel}: ${diagnosis.actions.map((a) => translateDynamicSentence(a, lang)).join(". ")}`;
		const speakLang = getLanguageCode(lang);
		speakText(speechText, speakLang, () => {
			setIsSpeaking(false);
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FarmerShell, {
		title: "Crop Health Check",
		subtitle: "AI disease diagnosis from photo or voice",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "file",
				ref: fileInputRef,
				accept: "image/*",
				capture: "environment",
				onChange: handleImageUpload,
				className: "hidden"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-5 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					interactive: true,
					className: "flex flex-col justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-5 w-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-bold text-foreground",
							children: "📷 Take a Photo"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "Hold the leaf steady in daylight. Take a photo or upload from your gallery."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 flex flex-wrap gap-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							onClick: () => fileInputRef.current?.click(),
							className: "flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-4 w-4" }), " Open Camera / Upload"]
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					interactive: true,
					className: "flex flex-col justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/20 text-earth",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "h-5 w-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-bold text-foreground",
							children: "🎙️ Describe the Problem"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "Speak in Marathi or Hindi — e.g. \"पाने पिवळी पडत आहेत आणि कडा वाळत आहेत\""
						}),
						voiceText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 rounded-lg bg-card p-2 text-xs font-semibold text-primary border border-border",
							children: [
								"\"",
								voiceText,
								"\""
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							variant: isListening ? "gold" : "outline",
							className: `w-full ${isListening ? "animate-pulse" : ""}`,
							onClick: handleVoiceInput,
							children: isListening ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "h-4 w-4 text-earth" }), " Stop Listening..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "h-4 w-4 text-earth" }), " Start Speaking"] })
						})
					})]
				})]
			}),
			isAnalyzing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "mt-5 flex items-center justify-center p-8 text-center bg-secondary/40",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-7 w-7 animate-spin text-primary mr-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-bold text-foreground",
					children: "Analyzing leaf with Gemini Vision AI..."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: "Detecting fungal, bacterial, or pest symptoms"
				})] })]
			}),
			diagnosis && !isAnalyzing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "mt-5 border-attention/40 bg-attention/8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-5 w-5 text-earth" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-xl font-bold text-foreground",
								children: diagnosis.diagnosis
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
								status: diagnosis.severity,
								children: diagnosis.severity === "safe" ? "Healthy / Low Risk" : "Attention needed"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								variant: isSpeaking ? "gold" : "outline",
								onClick: handleSpeakDiagnosis,
								className: "py-1 px-3 text-xs",
								children: isSpeaking ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-3.5 w-3.5 text-earth" }), " Stop"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3.5 w-3.5 text-primary" }), " 🎙️ Listen"] })
							})]
						})]
					}),
					imagePreview && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 max-w-[200px] overflow-hidden rounded-xl border border-border shadow-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: imagePreview,
							alt: "Analyzed Leaf",
							className: "h-28 w-full object-cover"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-foreground/90 font-medium",
						children: diagnosis.summary
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2",
							children: "Recommended Immediate Steps:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionList, { items: diagnosis.actions })]
					}),
					diagnosis.possibleCauses && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap gap-2 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground font-semibold",
							children: "Possible factors:"
						}), diagnosis.possibleCauses.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-md bg-secondary px-2 py-0.5 text-foreground font-medium",
							children: c
						}, c))]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "mt-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-bold text-foreground",
						children: "📍 Nearby Crop Alerts"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground mt-0.5",
						children: "Real-time pest and disease outbreaks reported by neighboring farms"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 space-y-3",
						children: nearbyAlerts.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-secondary/60 p-4 border border-border/40",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-foreground",
									children: a.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
									status: a.status,
									children: a.distance
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: a.action
							})]
						}, a.title))
					})
				]
			})
		]
	});
}
//#endregion
export { CropHealth as component };

import { n as __toESM } from "../_runtime.mjs";
import { i as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { r as assistantSuggestions } from "./FarmerContext-8vVIR9Kd.mjs";
import { n as Btn, r as Card } from "./kit-B05MI05i.mjs";
import { I as LoaderCircle, O as Mic, i as Volume2, k as MicOff, r as VolumeX, v as Send } from "../_libs/lucide-react.mjs";
import { t as FarmerShell } from "./AppShell-WzmiNezm.mjs";
import { d as startSpeechRecognition, f as stopSpeaking, l as isSpeechRecognitionSupported, t as askGeminiAssistant, u as speakText } from "./public-apis-BljKSBHi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/assistant-1eeto-NX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var INITIAL_MESSAGES = [{
	from: "mitra",
	text: "Namaskar Ramesh 🙏 I am your Krishi Mitra farm assistant. Ask me anything about crop diseases, tomorrow's spraying, irrigation, or market prices in Marathi, Hindi, or English!",
	time: "Just now"
}];
function Assistant() {
	const [messages, setMessages] = (0, import_react.useState)(INITIAL_MESSAGES);
	const [input, setInput] = (0, import_react.useState)("");
	const [isLoading, setIsLoading] = (0, import_react.useState)(false);
	const [isListening, setIsListening] = (0, import_react.useState)(false);
	const [playingIndex, setPlayingIndex] = (0, import_react.useState)(null);
	const [language, setLanguage] = (0, import_react.useState)("hi-IN");
	const [showKeyInput, setShowKeyInput] = (0, import_react.useState)(false);
	const [apiKeyInput, setApiKeyInput] = (0, import_react.useState)(typeof window !== "undefined" ? localStorage.getItem("fasal_gemini_api_key") || "" : "");
	const chatBottomRef = (0, import_react.useRef)(null);
	const stopListeningRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [messages, isLoading]);
	(0, import_react.useEffect)(() => {
		return () => {
			stopSpeaking();
			if (stopListeningRef.current) stopListeningRef.current();
		};
	}, []);
	const send = async (text) => {
		if (!text.trim() || isLoading) return;
		const userText = text.trim();
		const nowTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-IN", {
			hour: "2-digit",
			minute: "2-digit"
		});
		const updatedMessages = [...messages, {
			from: "you",
			text: userText,
			time: nowTime
		}];
		setMessages(updatedMessages);
		setInput("");
		setIsLoading(true);
		try {
			const history = messages.slice(-6).map((m) => ({
				role: m.from === "you" ? "user" : "model",
				text: m.text
			}));
			const aiReply = await askGeminiAssistant(userText, history);
			setMessages((prev) => [...prev, {
				from: "mitra",
				text: aiReply,
				time: (/* @__PURE__ */ new Date()).toLocaleTimeString("en-IN", {
					hour: "2-digit",
					minute: "2-digit"
				})
			}]);
			const nextIdx = updatedMessages.length;
			setPlayingIndex(nextIdx);
			speakText(aiReply, language, () => {
				setPlayingIndex(null);
			});
		} catch (err) {
			setMessages((prev) => [...prev, {
				from: "mitra",
				text: "🙏 I am temporarily having trouble connecting. Please check your internet connection or try again.",
				time: nowTime
			}]);
		} finally {
			setIsLoading(false);
		}
	};
	const toggleVoiceRecording = () => {
		if (isListening) {
			if (stopListeningRef.current) {
				stopListeningRef.current();
				stopListeningRef.current = null;
			}
			setIsListening(false);
			return;
		}
		if (!isSpeechRecognitionSupported()) {
			alert("Voice recognition is not supported in this browser. Please use Chrome, Edge or Safari.");
			return;
		}
		stopSpeaking();
		setPlayingIndex(null);
		const stopFn = startSpeechRecognition((transcript) => {
			setInput(transcript);
			send(transcript);
		}, (listening) => {
			setIsListening(listening);
		}, language);
		stopListeningRef.current = stopFn;
	};
	const handleSpeakMessage = (text, idx) => {
		if (playingIndex === idx) {
			stopSpeaking();
			setPlayingIndex(null);
			return;
		}
		stopSpeaking();
		setPlayingIndex(idx);
		speakText(text, language, () => {
			setPlayingIndex(null);
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FarmerShell, {
		title: "Krishi Mitra",
		subtitle: "🎙️ AI farm assistant in your language",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-4 flex flex-wrap items-center justify-end gap-2 text-xs",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-muted-foreground font-medium",
					children: "Voice Language:"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					value: language,
					onChange: (e) => setLanguage(e.target.value),
					className: "rounded-lg border border-input bg-card px-2.5 py-1 font-medium text-foreground text-xs outline-none",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "mr-IN",
							children: "मराठी (Marathi)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "hi-IN",
							children: "हिन्दी (Hindi)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "or-IN",
							children: "ଓଡ଼ିଆ (Odia)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "en-IN",
							children: "English"
						})
					]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "flex h-[65vh] flex-col overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 space-y-4 overflow-y-auto p-2 pr-3",
					children: [
						messages.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `flex flex-col ${m.from === "you" ? "items-end" : "items-start"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: m.from === "you" ? "max-w-[85%] rounded-2xl rounded-tr-none bg-primary px-4 py-3 text-sm font-medium text-primary-foreground shadow-sm" : "max-w-[85%] rounded-2xl rounded-tl-none bg-secondary/80 border border-border/50 px-4 py-3 text-sm font-medium text-foreground shadow-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "whitespace-pre-line leading-relaxed",
									children: m.text
								}), m.from === "mitra" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2.5 flex items-center justify-between border-t border-border/40 pt-2 text-[11px] text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: m.time }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => handleSpeakMessage(m.text, i),
										className: "inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-semibold text-primary hover:bg-primary/10 transition-colors",
										title: "Listen to this answer",
										children: playingIndex === i ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-3.5 w-3.5 animate-pulse text-earth" }),
											" ",
											"Stop"
										] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3.5 w-3.5" }), " Speak"] })
									})]
								})]
							}), m.from === "you" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 text-[10px] text-muted-foreground mr-1",
								children: m.time
							})]
						}, i)),
						isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 rounded-2xl rounded-tl-none bg-secondary/70 px-4 py-3 text-xs text-muted-foreground w-fit",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Krishi Mitra is thinking..." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: chatBottomRef })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 flex flex-wrap gap-1.5 border-t border-border/50 pt-2.5",
					children: assistantSuggestions.map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => send(q),
						disabled: isLoading,
						className: "rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground hover:bg-secondary active:scale-95 transition-all disabled:opacity-50",
						children: q
					}, q))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (e) => {
						e.preventDefault();
						send(input);
					},
					className: "mt-3 flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: input,
							onChange: (e) => setInput(e.target.value),
							placeholder: isListening ? "Listening to your voice..." : "Type in Marathi, Hindi or English…",
							disabled: isLoading,
							className: `h-12 flex-1 rounded-xl border px-4 text-sm outline-none transition-all focus:ring-2 focus:ring-ring ${isListening ? "border-earth bg-attention/10 text-earth font-semibold animate-pulse" : "border-input bg-background text-foreground"}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							variant: isListening ? "gold" : "outline",
							type: "button",
							onClick: toggleVoiceRecording,
							className: `h-12 px-4 transition-all ${isListening ? "animate-pulse" : ""}`,
							title: "Click to speak (Voice Recognition)",
							children: isListening ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "h-5 w-5 text-earth" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "h-5 w-5 text-primary" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							type: "submit",
							disabled: isLoading || !input.trim(),
							className: "h-12 px-5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" })
						})
					]
				})
			]
		})]
	});
}
//#endregion
export { Assistant as component };

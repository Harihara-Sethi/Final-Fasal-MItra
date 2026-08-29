import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import {
  Mic,
  MicOff,
  Send,
  Volume2,
  VolumeX,
  Sparkles,
  Loader2,
  Key,
  Check,
  X,
} from "lucide-react";
import { FarmerShell } from "@/components/AppShell";
import { Btn, Card } from "@/components/kit";
import { assistantSuggestions } from "@/lib/mock";
import {
  askGeminiAssistant,
  speakText,
  stopSpeaking,
  startSpeechRecognition,
  isSpeechRecognitionSupported,
  getGeminiApiKey,
  setGeminiApiKey,
} from "@/lib/public-apis";

export const Route = createFileRoute("/farmer/assistant")({
  head: () => ({
    meta: [
      { title: "Krishi Mitra Assistant | Fasal Mitra" },
      {
        name: "description",
        content:
          "Ask about spraying, irrigation, crop problems or prices by voice or text, and get short answers you can act on.",
      },
      { property: "og:title", content: "Krishi Mitra Assistant | Fasal Mitra" },
      {
        property: "og:description",
        content: "Your voice-first farm assistant in your own language.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Assistant,
});

type Msg = {
  from: "you" | "mitra";
  text: string;
  time: string;
};

const INITIAL_MESSAGES: Msg[] = [
  {
    from: "mitra",
    text: "Namaskar Ramesh 🙏 I am your Krishi Mitra farm assistant. Ask me anything about crop diseases, tomorrow's spraying, irrigation, or market prices in Marathi, Hindi, or English!",
    time: "Just now",
  },
];

function Assistant() {
  const [messages, setMessages] = useState<Msg[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [language, setLanguage] = useState<"mr-IN" | "hi-IN" | "en-IN">(
    "hi-IN",
  );

  const chatBottomRef = useRef<HTMLDivElement>(null);
  const stopListeningRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    return () => {
      stopSpeaking();
      if (stopListeningRef.current) stopListeningRef.current();
    };
  }, []);

  const send = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userText = text.trim();
    const nowTime = new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });

    // 1. Add user message
    const updatedMessages: Msg[] = [
      ...messages,
      { from: "you", text: userText, time: nowTime },
    ];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      // 2. Prepare conversation history for Gemini API
      const history = messages.slice(-6).map((m) => ({
        role: m.from === "you" ? ("user" as const) : ("model" as const),
        text: m.text,
      }));

      // 3. Query Gemini AI API (or agricultural expert engine fallback)
      const aiReply = await askGeminiAssistant(userText, history);

      setMessages((prev) => [
        ...prev,
        {
          from: "mitra",
          text: aiReply,
          time: new Date().toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          from: "mitra",
          text: "🙏 I am temporarily having trouble connecting. Please check your internet connection or try again.",
          time: nowTime,
        },
      ]);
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
      alert(
        "Voice recognition is not supported in this browser. Please use Chrome, Edge or Safari.",
      );
      return;
    }

    stopSpeaking();
    setPlayingIndex(null);

    const stopFn = startSpeechRecognition(
      (transcript) => {
        setInput(transcript);
        send(transcript);
      },
      (listening) => {
        setIsListening(listening);
      },
      language,
    );

    stopListeningRef.current = stopFn;
  };

  const handleSpeakMessage = (text: string, idx: number) => {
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

  const [currentKey, setCurrentKey] = useState<string>("");
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [keyInput, setKeyInput] = useState("");

  useEffect(() => {
    const key = getGeminiApiKey();
    setCurrentKey(key);
    setKeyInput(key);
  }, []);

  const handleSaveKey = () => {
    setGeminiApiKey(keyInput.trim());
    setCurrentKey(keyInput.trim());
    setShowKeyModal(false);
  };

  const hasApiKey = Boolean(currentKey);

  return (
    <FarmerShell
      title="Krishi Mitra"
      subtitle="🎙️ AI farm assistant in your language"
    >
      {/* Top Status & Language Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            {hasApiKey
              ? "Google Gemini 3.6 Flash Active"
              : "AI Farming Expert Engine Active"}
          </span>

          <button
            onClick={() => setShowKeyModal(true)}
            className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-[11px] font-semibold text-muted-foreground hover:text-foreground hover:bg-secondary transition"
            title="Configure Gemini API Key"
          >
            <Key className="h-3 w-3 text-amber-500" />
            {hasApiKey ? "Key: Saved" : "Set API Key"}
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-muted-foreground font-medium">
            Voice Language:
          </span>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as any)}
            className="rounded-lg border border-input bg-card px-2.5 py-1 font-medium text-foreground text-xs outline-none"
          >
            <option value="mr-IN">मराठी (Marathi)</option>
            <option value="hi-IN">हिन्दी (Hindi)</option>
            <option value="en-IN">English</option>
          </select>
        </div>
      </div>

      {/* In-App API Key Modal */}
      {showKeyModal && (
        <div className="mb-4 rounded-2xl border border-primary/30 bg-card p-4 shadow-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Key className="h-4 w-4 text-primary" />
              <h4 className="font-semibold text-foreground text-sm">
                Google Gemini API Key
              </h4>
            </div>
            <button
              onClick={() => setShowKeyModal(false)}
              className="rounded-lg p-1 text-muted-foreground hover:bg-secondary"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Paste your free API key from Google AI Studio. It saves directly in
            your browser session and connects instantly.
          </p>
          <div className="mt-3 flex gap-2">
            <input
              type="password"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="AIzaSy..."
              className="h-10 flex-1 rounded-xl border border-input bg-background px-3 text-xs font-mono outline-none focus:ring-2 focus:ring-ring"
            />
            <button
              onClick={handleSaveKey}
              className="inline-flex items-center gap-1 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:brightness-110"
            >
              <Check className="h-3.5 w-3.5" /> Save
            </button>
          </div>
        </div>
      )}

      <Card className="flex h-[65vh] flex-col overflow-hidden">
        {/* Chat History Messages */}
        <div className="flex-1 space-y-4 overflow-y-auto p-2 pr-3">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex flex-col ${m.from === "you" ? "items-end" : "items-start"}`}
            >
              <div
                className={
                  m.from === "you"
                    ? "max-w-[85%] rounded-2xl rounded-tr-none bg-primary px-4 py-3 text-sm font-medium text-primary-foreground shadow-sm"
                    : "max-w-[85%] rounded-2xl rounded-tl-none bg-secondary/80 border border-border/50 px-4 py-3 text-sm font-medium text-foreground shadow-sm"
                }
              >
                <p className="whitespace-pre-line leading-relaxed">{m.text}</p>

                {m.from === "mitra" && (
                  <div className="mt-2.5 flex items-center justify-between border-t border-border/40 pt-2 text-[11px] text-muted-foreground">
                    <span>{m.time}</span>
                    <button
                      onClick={() => handleSpeakMessage(m.text, i)}
                      className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-semibold text-primary hover:bg-primary/10 transition-colors"
                      title="Listen to this answer"
                    >
                      {playingIndex === i ? (
                        <>
                          <VolumeX className="h-3.5 w-3.5 animate-pulse text-earth" />{" "}
                          Stop
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-3.5 w-3.5" /> Speak
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
              {m.from === "you" && (
                <span className="mt-1 text-[10px] text-muted-foreground mr-1">
                  {m.time}
                </span>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-2 rounded-2xl rounded-tl-none bg-secondary/70 px-4 py-3 text-xs text-muted-foreground w-fit">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              <span>Krishi Mitra is thinking...</span>
            </div>
          )}

          <div ref={chatBottomRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="mt-2 flex flex-wrap gap-1.5 border-t border-border/50 pt-2.5">
          {assistantSuggestions.map((q) => (
            <button
              key={q}
              onClick={() => send(q)}
              disabled={isLoading}
              className="rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground hover:bg-secondary active:scale-95 transition-all disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Live Input Form & Voice Mic */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="mt-3 flex items-center gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              isListening
                ? "Listening to your voice..."
                : "Type in Marathi, Hindi or English…"
            }
            disabled={isLoading}
            className={`h-12 flex-1 rounded-xl border px-4 text-sm outline-none transition-all focus:ring-2 focus:ring-ring ${
              isListening
                ? "border-earth bg-attention/10 text-earth font-semibold animate-pulse"
                : "border-input bg-background text-foreground"
            }`}
          />

          <Btn
            variant={isListening ? "gold" : "outline"}
            type="button"
            onClick={toggleVoiceRecording}
            className={`h-12 px-4 transition-all ${isListening ? "animate-pulse" : ""}`}
            title="Click to speak (Voice Recognition)"
          >
            {isListening ? (
              <MicOff className="h-5 w-5 text-earth" />
            ) : (
              <Mic className="h-5 w-5 text-primary" />
            )}
          </Btn>

          <Btn
            type="submit"
            disabled={isLoading || !input.trim()}
            className="h-12 px-5"
          >
            <Send className="h-4 w-4" />
          </Btn>
        </form>
      </Card>
    </FarmerShell>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import {
  Camera,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Upload,
  Sparkles,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { FarmerShell } from "@/components/AppShell";
import { ActionList, Btn, Card, StatusPill } from "@/components/kit";
import { nearbyAlerts } from "@/lib/mock";
import {
  diagnoseCropLeafWithAI,
  isPlantImage,
  speakText,
  stopSpeaking,
  startSpeechRecognition,
  isSpeechRecognitionSupported,
  type CropDiagnosisResult,
} from "@/lib/public-apis";
import { useFarmer } from "@/context/FarmerContext";
import { translate, translateDynamicSentence, getLanguageCode } from "@/lib/i18n";

export const Route = createFileRoute("/farmer/crop-health")({
  head: () => ({
    meta: [
      { title: "Crop Health Check | Fasal Mitra" },
      {
        name: "description",
        content:
          "Photograph or describe a crop problem and get a plain-language diagnosis with prevention steps and nearby alerts.",
      },
      { property: "og:title", content: "AI Crop Health Check | Fasal Mitra" },
      {
        property: "og:description",
        content:
          "Photo or voice based crop problem checks for farmers powered by AI.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CropHealth,
});

function CropHealth() {
  const { farmer } = useFarmer();
  const lang = farmer.language;
  const [diagnosis, setDiagnosis] = useState<CropDiagnosisResult | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [voiceText, setVoiceText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const stopListeningRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      stopSpeaking();
      if (stopListeningRef.current) stopListeningRef.current();
    };
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = event.target?.result as string;
      setImagePreview(base64);
      runDiagnosis(base64, voiceText);
    };
    reader.readAsDataURL(file);
  };

  const runDiagnosis = async (base64Img: string, description: string) => {
    setIsAnalyzing(true);
    try {
      // Verify image is a plant/leaf using Gemini helper
      const isPlant = await isPlantImage(base64Img);
      if (!isPlant) {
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
    const stopFn = startSpeechRecognition(
      (transcript) => {
        setVoiceText(transcript);
        runDiagnosis(imagePreview || "demo", transcript);
      },
      (listening) => {
        setIsListening(listening);
      },
      speakLang,
    );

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
    
    const transDiagnosis = translateDynamicSentence(diagnosis.diagnosis, lang);
    const transSummary = translateDynamicSentence(diagnosis.summary, lang);
    const transActions = diagnosis.actions.map(a => translateDynamicSentence(a, lang)).join(". ");

    const speechText = `${diagnosisLabel}: ${transDiagnosis}. ${transSummary}. ${actionsLabel}: ${transActions}`;

    const speakLang = getLanguageCode(lang);
    speakText(speechText, speakLang, () => {
      setIsSpeaking(false);
    });
  };

  return (
    <FarmerShell
      title="Crop Health Check"
      subtitle="AI disease diagnosis from photo or voice"
    >
      {/* Hidden File Input for Camera / Gallery */}
      <input
        type="file"
        ref={fileInputRef}
        accept="image/*"
        capture="environment"
        onChange={handleImageUpload}
        className="hidden"
      />

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Photo Upload Card */}
        <Card interactive className="flex flex-col justify-between">
          <div>
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Camera className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-bold text-foreground">
              📷 Take a Photo
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Hold the leaf steady in daylight. Take a photo or upload from your
              gallery.
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <Btn
              onClick={() => fileInputRef.current?.click()}
              className="flex-1"
            >
              <Upload className="h-4 w-4" /> Open Camera / Upload
            </Btn>
          </div>
        </Card>

        {/* Voice Description Card */}
        <Card interactive className="flex flex-col justify-between">
          <div>
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/20 text-earth">
              <Mic className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-bold text-foreground">
              🎙️ Describe the Problem
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Speak in Marathi or Hindi — e.g. "पाने पिवळी पडत आहेत आणि कडा वाळत
              आहेत"
            </p>
            {voiceText && (
              <p className="mt-2 rounded-lg bg-card p-2 text-xs font-semibold text-primary border border-border">
                "{voiceText}"
              </p>
            )}
          </div>

          <div className="mt-4">
            <Btn
              variant={isListening ? "gold" : "outline"}
              className={`w-full ${isListening ? "animate-pulse" : ""}`}
              onClick={handleVoiceInput}
            >
              {isListening ? (
                <>
                  <MicOff className="h-4 w-4 text-earth" /> Stop Listening...
                </>
              ) : (
                <>
                  <Mic className="h-4 w-4 text-earth" /> Start Speaking
                </>
              )}
            </Btn>
          </div>
        </Card>
      </div>

      {/* Analysis Loading State */}
      {isAnalyzing && (
        <Card className="mt-5 flex items-center justify-center p-8 text-center bg-secondary/40">
          <Loader2 className="h-7 w-7 animate-spin text-primary mr-3" />
          <div>
            <p className="font-bold text-foreground">
              Analyzing leaf with Gemini Vision AI...
            </p>
            <p className="text-xs text-muted-foreground">
              Detecting fungal, bacterial, or pest symptoms
            </p>
          </div>
        </Card>
      )}

      {/* Image Preview & Live Diagnosis Result */}
      {diagnosis && !isAnalyzing && (
        <Card className="mt-5 border-attention/40 bg-attention/8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-earth" />
              <h3 className="font-display text-xl font-bold text-foreground">
                {diagnosis.diagnosis}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <StatusPill status={diagnosis.severity}>
                {diagnosis.severity === "safe"
                  ? "Healthy / Low Risk"
                  : "Attention needed"}
              </StatusPill>
              <Btn
                variant={isSpeaking ? "gold" : "outline"}
                onClick={handleSpeakDiagnosis}
                className="py-1 px-3 text-xs"
              >
                {isSpeaking ? (
                  <>
                    <VolumeX className="h-3.5 w-3.5 text-earth" /> Stop
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-primary" /> 🎙️ Listen
                  </>
                )}
              </Btn>
            </div>
          </div>

          {imagePreview && (
            <div className="mt-3 max-w-[200px] overflow-hidden rounded-xl border border-border shadow-sm">
              <img
                src={imagePreview}
                alt="Analyzed Leaf"
                className="h-28 w-full object-cover"
              />
            </div>
          )}

          <p className="mt-3 text-sm text-foreground/90 font-medium">
            {diagnosis.summary}
          </p>

          <div className="mt-4">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
              Recommended Immediate Steps:
            </p>
            <ActionList items={diagnosis.actions} />
          </div>

          {diagnosis.possibleCauses && (
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="text-muted-foreground font-semibold">
                Possible factors:
              </span>
              {diagnosis.possibleCauses.map((c) => (
                <span
                  key={c}
                  className="rounded-md bg-secondary px-2 py-0.5 text-foreground font-medium"
                >
                  {c}
                </span>
              ))}
            </div>
          )}
        </Card>
      )}

      {/* Nearby Crop Alerts */}
      <Card className="mt-5">
        <h3 className="font-display text-lg font-bold text-foreground">
          📍 Nearby Crop Alerts
        </h3>
        <p className="text-xs text-muted-foreground mt-0.5">
          Real-time pest and disease outbreaks reported by neighboring farms
        </p>
        <div className="mt-4 space-y-3">
          {nearbyAlerts.map((a) => (
            <div
              key={a.title}
              className="rounded-xl bg-secondary/60 p-4 border border-border/40"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-foreground">{a.title}</p>
                <StatusPill status={a.status}>{a.distance}</StatusPill>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{a.action}</p>
            </div>
          ))}
        </div>
      </Card>
    </FarmerShell>
  );
}

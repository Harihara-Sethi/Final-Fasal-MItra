export type SupportedLanguage =
  | "मराठी / Marathi"
  | "हिन्दी / Hindi"
  | "ਪੰਜਾਬੀ / Punjabi"
  | "తెలుగు / Telugu"
  | "தமிழ் / Tamil"
  | "English";

export const translations: Record<string, Record<string, string>> = {
  // NAVIGATION
  Home: {
    "मराठी / Marathi": "मुख्यपृष्ठ",
    "हिन्दी / Hindi": "होम",
    "ਪੰਜਾਬੀ / Punjabi": "ਮੁੱਖ ਪੰਨਾ",
    "తెలుగు / Telugu": "హోమ్",
    "தமிழ் / Tamil": "முகப்பு",
    English: "Home",
  },
  "Today's Plan": {
    "मराठी / Marathi": "आजची योजना",
    "हिन्दी / Hindi": "आज की योजना",
    "ਪੰਜਾਬੀ / Punjabi": "ਅੱਜ ਦੀ ਯੋਜਨਾ",
    "తెలుగు / Telugu": "ఈరోజు ప్రణాళిక",
    "தமிழ் / Tamil": "இன்றைய திட்டம்",
    English: "Today's Plan",
  },
  "My Farm": {
    "मराठी / Marathi": "माझे शेत",
    "हिन्दी / Hindi": "मेरा खेत",
    "ਪੰਜਾਬੀ / Punjabi": "ਮੇਰਾ ਖੇਤ",
    "తెలుగు / Telugu": "నా పొలం",
    "தமிழ் / Tamil": "என் பண்ணை",
    English: "My Farm",
  },
  Weather: {
    "मराठी / Marathi": "हवामान",
    "हिन्दी / Hindi": "मौसम",
    "ਪੰਜਾਬੀ / Punjabi": "ਮੌਸਮ",
    "తెలుగు / Telugu": "వాతావరణం",
    "தமிழ் / Tamil": "வானிலை",
    English: "Weather",
  },
  "Crop Health": {
    "मराठी / Marathi": "पिकांचे आरोग्य",
    "हिन्दी / Hindi": "फसल स्वास्थ्य",
    "ਪੰਜਾਬੀ / Punjabi": "ਫਸਲ ਦੀ ਸਿਹਤ",
    "తెలుగు / Telugu": "పంట ఆరోగ్యం",
    "தமிழ் / Tamil": "பயிர் ஆரோக்கியம்",
    English: "Crop Health",
  },
  Market: {
    "मराठी / Marathi": "बाजार भाव",
    "हिन्दी / Hindi": "मंडी भाव",
    "ਪੰਜਾਬੀ / Punjabi": "ਮੰਡੀ ਦੇ ਭਾਅ",
    "తెలుగు / Telugu": "మార్కెట్ ధరలు",
    "தமிழ் / Tamil": "சந்தை விலை",
    English: "Market",
  },
  "Farm Stability": {
    "मराठी / Marathi": "शेत संकट पातळी",
    "हिन्दी / Hindi": "फार्म संकट स्तर",
    "ਪੰਜਾਬੀ / Punjabi": "ਖੇਤ ਸੰਕਟ ਪੱਧਰ",
    "తెలుగు / Telugu": "పొలం క్లిష్టత స్థాయి",
    "தமிழ் / Tamil": "பண்ணை துன்ப நிலை",
    English: "Farm Distress Level",
  },
  "Farm Distress Level": {
    "मराठी / Marathi": "शेत संकट पातळी",
    "हिन्दी / Hindi": "फार्म संकट स्तर",
    "ਪੰਜਾਬੀ / Punjabi": "ਖੇਤ ਸੰਕਟ ਪੱਧਰ",
    "తెలుగు / Telugu": "పొలం క్లిష్టత స్థాయి",
    "தமிழ் / Tamil": "பண்ணை துன்ப நிலை",
    English: "Farm Distress Level",
  },
  "Krishi Mitra": {
    "मराठी / Marathi": "कृषी मित्र सहाय्यक",
    "हिन्दी / Hindi": "कृषि मित्र सहायक",
    "ਪੰਜਾਬੀ / Punjabi": "ਕ੍ਰਿਸ਼ੀ ਮਿੱਤਰ",
    "తెలుగు / Telugu": "కృషి మిత్ర",
    "தமிழ் / Tamil": "க்ரிஷி மித்ரா",
    English: "Krishi Mitra",
  },
  "Help Me Now": {
    "मराठी / Marathi": "आत्ताच मदत घ्या",
    "हिन्दी / Hindi": "अभी सहायता पाएं",
    "ਪੰਜਾਬੀ / Punjabi": "ਹੁਣੇ ਮਦਦ ਲਓ",
    "తెలుగు / Telugu": "ఇప్పుడే సాయం",
    "தமிழ் / Tamil": "உடனடி உதவி",
    English: "Help Me Now",
  },
  "Local Support": {
    "मराठी / Marathi": "स्थानिक मदत",
    "हिन्दी / Hindi": "स्थानीय सहायता",
    "ਪੰਜਾਬੀ / Punjabi": "ਸਥਾਨਕ ਸਹਾਇਤਾ",
    "తెలుగు / Telugu": "స్థానిక మద్దతు",
    "தமிழ் / Tamil": "உள்ளூர் ஆதரவு",
    English: "Local Support",
  },
  Notifications: {
    "मराठी / Marathi": "सूचना",
    "हिन्दी / Hindi": "सूचनाएं",
    "ਪੰਜਾਬੀ / Punjabi": "ਸੂਚਨਾਵਾਂ",
    "తెలుగు / Telugu": "నోటిఫికేషన్లు",
    "தமிழ் / Tamil": "அறிவிப்புகள்",
    English: "Notifications",
  },
  Profile: {
    "मराठी / Marathi": "माझे प्रोफाइल",
    "हिन्दी / Hindi": "प्रोफाइल",
    "ਪੰਜਾਬੀ / Punjabi": "ਪ੍ਰੋਫਾਈਲ",
    "తెలుగు / Telugu": "ప్రొఫైల్",
    "தமிழ் / Tamil": "சுயவிவரம்",
    English: "Profile",
  },

  // HEADINGS & CARD BANNERS
  "Today on Your Farm": {
    "मराठी / Marathi": "आज आपल्या शेतात",
    "हिन्दी / Hindi": "आज आपके खेत में",
    "ਪੰਜਾਬੀ / Punjabi": "ਅੱਜ ਤੁਹਾਡੇ ਖੇਤ ਵਿੱਚ",
    "తెలుగు / Telugu": "ఈరోజు మీ పొలంలో",
    "தமிழ் / Tamil": "இன்று உங்கள் பண்ணையில்",
    English: "Today on Your Farm",
  },
  Namaskar: {
    "मराठी / Marathi": "नमस्कार",
    "हिन्दी / Hindi": "नमस्कार",
    "ਪੰਜਾਬੀ / Punjabi": "ਸਤਿ ਸ਼੍ਰੀ ਅਕਾਲ",
    "తెలుగు / Telugu": "నమస్కారం",
    "தமிழ் / Tamil": "வணக்கம்",
    English: "Hello",
  },
  "Your Next Best Action": {
    "मराठी / Marathi": "तुमची पुढील सर्वोत्तम कृती",
    "हिन्दी / Hindi": "आपका अगला सबसे अच्छा कदम",
    "ਪੰਜਾਬੀ / Punjabi": "ਤੁਹਾਡਾ ਅਗਲਾ ਸਭ ਤੋਂ ਵਧੀਆ ਕਦਮ",
    "తెలుగు / Telugu": "మీ తదుపరి ఉత్తమ చర్య",
    "தமிழ் / Tamil": "உங்கள் അടുത്ത சிறந்த நடவடிக்கை",
    English: "Your Next Best Action",
  },
  "Tomorrow's Farm Advice": {
    "मराठी / Marathi": "उद्याचा शेती सल्ला",
    "हिन्दी / Hindi": "कल का कृषि परामर्श",
    "ਪੰਜਾਬੀ / Punjabi": "ਕੱਲ੍ਹ ਦੀ ਖੇਤੀ ਸਲਾਹ",
    "తెలుగు / Telugu": "రేపటి వ్యవసాయ సలహా",
    "தமிழ் / Tamil": "நாளை பண்ணை ஆலோசனை",
    English: "Tomorrow's Farm Advice",
  },
  "Crop Status": {
    "मराठी / Marathi": "पिकांची स्थिती",
    "हिन्दी / Hindi": "फसल की स्थिति",
    "ਪੰਜਾਬੀ / Punjabi": "ਫਸਲ ਦੀ ਸਥਿਤੀ",
    "తెలుగు / Telugu": "పంట పరిస్థితి",
    "தமிழ் / Tamil": "பயிர் நிலை",
    English: "Crop Status",
  },
  "Market Update": {
    "मराठी / Marathi": "बाजार ताजी बातमी",
    "हिन्दी / Hindi": "मंडी की ताज़ा खबर",
    "ਪੰਜਾਬੀ / Punjabi": "ਮੰਡੀ ਦੀ ਨਵੀਂ ਜਾਣਕਾਰੀ",
    "తెలుగు / Telugu": "మార్కెట్ సమాచారం",
    "தமிழ் / Tamil": "சந்தை நேரலை",
    English: "Market Update",
  },
  "Ask Your Farm Assistant": {
    "मराठी / Marathi": "आपल्या कृषी मित्राला विचारा",
    "हिन्दी / Hindi": "अपने कृषि मित्र से पूछें",
    "ਪੰਜਾਬੀ / Punjabi": "ਆਪਣੇ ਕ੍ਰਿਸ਼ੀ ਮਿੱਤਰ ਨੂੰ ਪੁੱਛੋ",
    "తెలుగు / Telugu": "మీ కృషి మిత్రను అడగండి",
    "தமிழ் / Tamil": "உங்கள் பண்ணை உதவியாளரிடம் கேட்கவும்",
    English: "Ask Your Farm Assistant",
  },
  Language: {
    "मराठी / Marathi": "भाषा",
    "हिन्दी / Hindi": "भाषा",
    "ਪੰਜਾਬੀ / Punjabi": "ਭਾਸ਼ਾ",
    "తెలుగు / Telugu": "భాష",
    "தமிழ் / Tamil": "மொழி",
    English: "Language",
  },
  "Land Size": {
    "मराठी / Marathi": "जमिनीचे क्षेत्रफळ",
    "हिन्दी / Hindi": "जमीन का आकार",
    "ਪੰਜਾਬੀ / Punjabi": "ਜ਼ਮੀਨ ਦਾ ਆਕਾਰ",
    "తెలుగు / Telugu": "పొలం విస్తీర్ణం",
    "தமிழ் / Tamil": "நில அளவு",
    English: "Land Size",
  },
  "Phone Number": {
    "मराठी / Marathi": "फोन नंबर",
    "हिन्दी / Hindi": "फ़ोन नंबर",
    "ਪੰਜਾਬੀ / Punjabi": "ਫੋਨ ਨੰਬਰ",
    "తెలుగు / Telugu": "ఫోన్ నంబర్",
    "தமிழ் / Tamil": "தொலைபேசி எண்",
    English: "Phone Number",
  },
  "Primary Crops": {
    "मराठी / Marathi": "प्रमुख पिके",
    "हिन्दी / Hindi": "मुख्य फसलें",
    "ਪੰਜਾਬੀ / Punjabi": "ਮੁੱਖ ਫਸਲਾਂ",
    "తెలుగు / Telugu": "ప్రధాన పంటలు",
    "தமிழ் / Tamil": "முதன்மை பயிர்கள்",
    English: "Primary Crops",
  },
  "Crop Stage": {
    "मराठी / Marathi": "पिकाची अवस्था",
    "हिन्दी / Hindi": "फसल का चरण",
    "ਪੰਜਾਬੀ / Punjabi": "ਫਸਲ ਦਾ ਪੜਾਅ",
    "తెలుగు / Telugu": "పంట దశ",
    "தமிழ் / Tamil": "பயிர் நிலைமை",
    English: "Crop Stage",
  },
  "Accessibility settings": {
    "मराठी / Marathi": "सुलभता सेटिंग्ज",
    "हिन्दी / Hindi": "पहुंच-योग्यता सेटिंग्स",
    "ਪੰਜਾਬੀ / Punjabi": "ਸੁਖਾਲੀ ਵਰਤੋਂ ਦੀਆਂ ਸੈਟਿੰਗਾਂ",
    "తెలుగు / Telugu": "యాక్సెసిబిలిటీ సెట్టింగ్‌లు",
    "தமிழ் / Tamil": "அணுகல்தன்மை அமைப்புகள்",
    English: "Accessibility settings",
  },

  // BUTTONS & ACTIONS
  "Why this recommendation?": {
    "मराठी / Marathi": "ही शिफारस का दिली?",
    "हिन्दी / Hindi": "यह सलाह क्यों?",
    "ਪੰਜਾਬੀ / Punjabi": "ਇਹ ਸਲਾਹ ਕਿਉਂ?",
    "తెలుగు / Telugu": "ఈ సిఫార్సు ఎందుకు?",
    "தமிழ் / Tamil": "ஏன் இந்த பரிந்துரை?",
    English: "Why this recommendation?",
  },
  "Hide explanation": {
    "मराठी / Marathi": "स्पष्टीकरण लपवा",
    "हिन्दी / Hindi": "विवरण छिपाएं",
    "ਪੰਜਾਬੀ / Punjabi": "ਜਾਣਕਾਰੀ ਛੁਪਾਓ",
    "తెలుగు / Telugu": "వివరాలు దాచు",
    "தமிழ் / Tamil": "விளக்கத்தை மறைக்கவும்",
    English: "Hide explanation",
  },
  "Listen to Advice": {
    "मराठी / Marathi": "🎙️ सल्ला ऐका",
    "हिन्दी / Hindi": "🎙️ सलाह सुनें",
    "ਪੰਜਾਬੀ / Punjabi": "🎙️ ਸਲਾਹ ਸੁਣੋ",
    "తెలుగు / Telugu": "🎙️ సలహా వినండి",
    "தமிழ் / Tamil": "🎙️ ஆலோசனையைக் கேட்கவும்",
    English: "🎙️ Listen to Advice",
  },
  "Stop Audio": {
    "मराठी / Marathi": "⏹️ आवाज थांबवा",
    "हिन्दी / Hindi": "⏹️ ऑडियो रोकें",
    "ਪੰਜਾਬੀ / Punjabi": "⏹️ ਆਡੀਓ ਰੋਕੋ",
    "తెలుగు / Telugu": "⏹️ ఆడియో ఆపు",
    "தமிழ் / Tamil": "⏹️ ஆடியோவை நிறுத்து",
    English: "⏹️ Stop Audio",
  },
  "View Weather Plan": {
    "मराठी / Marathi": "हवामान योजना पहा",
    "हिन्दी / Hindi": "मौसम योजना देखें",
    "ਪੰਜਾਬੀ / Punjabi": "ਮੌਸਮ ਦੀ ਯੋਜਨਾ ਵੇਖੋ",
    "తెలుగు / Telugu": "వాతావరణ ప్రణాళిక చూడండి",
    "தமிழ் / Tamil": "வானிலை திட்டத்தைப் பார்க்கவும்",
    English: "View Weather Plan",
  },
  "Open My Farm": {
    "मराठी / Marathi": "माझे शेत उघडा",
    "हिन्दी / Hindi": "मेरा खेत खोलें",
    "ਪੰਜਾਬੀ / Punjabi": "ਮੇਰਾ ਖੇਤ ਖੋਲ੍ਹੋ",
    "తెలుగు / Telugu": "నా పొలం తెరవండి",
    "தமிழ் / Tamil": "என் பண்ணையை திறக்கவும்",
    English: "Open My Farm",
  },
  "Should I Sell Now?": {
    "मराठी / Marathi": "मी आता विक्री करावी का?",
    "हिन्दी / Hindi": "क्या मुझे अभी बेचना चाहिए?",
    "ਪੰਜਾਬੀ / Punjabi": "ਕੀ ਮੈਨੂੰ ਹੁਣ ਵੇਚਣਾ ਚਾਹੀਦਾ ਹੈ?",
    "తెలుగు / Telugu": "నేను ఇప్పుడు అమ్మాలా?",
    "தமிழ் / Tamil": "இப்போது விற்க வேண்டுமா?",
    English: "Should I Sell Now?",
  },
  "Edit Profile Details": {
    "मराठी / Marathi": "प्रोफाइल संपादित करा",
    "हिन्दी / Hindi": "प्रोफ़ाइल संपादित करें",
    "ਪੰਜਾਬੀ / Punjabi": "ਪ੍ਰੋਫਾਈਲ ਸੋਧੋ",
    "తెలుగు / Telugu": "ప్రొఫైల్ సవరించండి",
    "தமிழ் / Tamil": "சுயவிவரத்தைத் திருத்தவும்",
    English: "Edit Profile Details",
  },
  "Cancel Editing": {
    "मराठी / Marathi": "संपादन रद्द करा",
    "हिन्दी / Hindi": "संपादन रद्द करें",
    "ਪੰਜਾਬੀ / Punjabi": "ਸੋਧ ਰੱਦ ਕਰੋ",
    "తెలుగు / Telugu": "రద్దు చేయి",
    "தமிழ் / Tamil": "ரத்துசெய்",
    English: "Cancel Editing",
  },
};

/**
 * Translates a given UI string according to selected farmer language.
 */
export function translate(key: string, language?: string): string {
  if (!language) return key;
  const match = translations[key];
  if (match && match[language]) {
    return match[language];
  }
  return key;
}

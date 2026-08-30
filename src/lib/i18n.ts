export type SupportedLanguage =
  | "मराठी / Marathi"
  | "हिन्दी / Hindi"
  | "ਪੰਜਾਬੀ / Punjabi"
  | "తెలుగు / Telugu"
  | "தமிழ் / Tamil"
  | "ଓଡ଼ିଆ / Odia"
  | "English";

export const translations: Record<string, Record<string, string>> = {
  // NAVIGATION
  Home: {
    "मराठी / Marathi": "मुख्यपृष्ठ",
    "हिन्दी / Hindi": "होम",
    "ਪੰਜਾਬੀ / Punjabi": "ਮੁੱਖ ਪੰਨਾ",
    "తెలుగు / Telugu": "హోమ్",
    "தமிழ் / Tamil": "முகப்பு",
    "ଓଡ଼ିଆ / Odia": "ମୁଖ୍ୟ ପୃଷ୍ଠା",
    English: "Home",
  },
  "Today's Plan": {
    "मराठी / Marathi": "आजची योजना",
    "हिन्दी / Hindi": "आज की योजना",
    "ਪੰਜਾਬੀ / Punjabi": "ਅੱਜ ਦੀ ਯੋਜਨਾ",
    "తెలుగు / Telugu": "ఈరోజు ప్రణాళిక",
    "தமிழ் / Tamil": "இன்றைய திட்டம்",
    "ଓଡ଼ିଆ / Odia": "ଆଜିର ଯୋଜନା",
    English: "Today's Plan",
  },
  "My Farm": {
    "मराठी / Marathi": "माझे शेत",
    "हिन्दी / Hindi": "मेरा खेत",
    "ਪੰਜਾਬੀ / Punjabi": "ਮੇਰਾ ਖੇਤ",
    "తెలుగు / Telugu": "నా పొలం",
    "தமிழ் / Tamil": "என் பண்ணை",
    "ଓଡ଼ିଆ / Odia": "ମୋର ଚାଷ ଜମି",
    English: "My Farm",
  },
  Weather: {
    "मराठी / Marathi": "हवामान",
    "हिन्दी / Hindi": "मौसम",
    "ਪੰਜਾਬੀ / Punjabi": "ਮੌਸਮ",
    "తెలుగు / Telugu": "వాతావరణం",
    "தமிழ் / Tamil": "வானிலை",
    "ଓଡ଼ିଆ / Odia": "ପାଣିପାଗ",
    English: "Weather",
  },
  "Crop Health": {
    "मराठी / Marathi": "पिकांचे आरोग्य",
    "हिन्दी / Hindi": "फसल स्वास्थ्य",
    "ਪੰਜਾਬੀ / Punjabi": "ਫਸਲ ਦੀ ਸਿਹਤ",
    "తెలుగు / Telugu": "పంట ఆరోగ్యం",
    "தமிழ் / Tamil": "பயிர் ஆரோக்கியம்",
    "ଓଡ଼ିଆ / Odia": "ଫସଲର ସ୍ୱାସ୍ଥ୍ୟ",
    English: "Crop Health",
  },
  Market: {
    "मराठी / Marathi": "बाजार भाव",
    "हिन्दी / Hindi": "मंडी भाव",
    "ਪੰਜਾਬੀ / Punjabi": "ਮੰਡੀ ਦੇ ਭਾਅ",
    "తెలుగు / Telugu": "మార్కెట్ ధరలు",
    "தமிழ் / Tamil": "சந்தை விலை",
    "ଓଡ଼ିଆ / Odia": "ମଣ୍ଡି ଦର",
    English: "Market",
  },
  "Farm Stability": {
    "मराठी / Marathi": "शेत संकट पातळी",
    "हिन्दी / Hindi": "फार्म संकट स्तर",
    "ਪੰਜਾਬੀ / Punjabi": "ਖੇਤ ਸੰਕਟ ਪੱਧਰ",
    "తెలుగు / Telugu": "పొలం క్లిష్టత స్థాయి",
    "தமிழ் / Tamil": "பண்ணை துன்ப நிலை",
    "ଓଡ଼ିଆ / Odia": "ଚାଷ ସଂକଟ ସ୍ତର",
    English: "Farm Distress Level",
  },
  "Farm Distress Level": {
    "मराठी / Marathi": "शेत संकट पातळी",
    "हिन्दी / Hindi": "फार्म संकट स्तर",
    "ਪੰਜਾਬੀ / Punjabi": "ਖੇਤ ਸੰਕਟ ਪੱਧਰ",
    "తెలుగు / Telugu": "పొలం క్లిష్టత స్థాయి",
    "தமிழ் / Tamil": "பண்ணை துன்ப நிலை",
    "ଓଡ଼ିଆ / Odia": "ଚାଷ ସଂକଟ ସ୍ତਰ",
    English: "Farm Distress Level",
  },
  "Krishi Mitra": {
    "मराठी / Marathi": "कृषी मित्र सहाय्यक",
    "हिन्दी / Hindi": "कृषि मित्र सहायक",
    "ਪੰਜਾਬੀ / Punjabi": "ਕ੍ਰਿਸ਼ੀ ਮਿੱਤਰ",
    "తెలుగు / Telugu": "కృషి మిత్ర",
    "தமிழ் / Tamil": "க்ரிஷி மித்ரா",
    "ଓଡ଼ିଆ / Odia": "କୃଷି ମିତ୍ର ସହାୟକ",
    English: "Krishi Mitra",
  },
  "Help Me Now": {
    "मराठी / Marathi": "आत्ताच मदत घ्या",
    "हिन्दी / Hindi": "अभी सहायता पाएं",
    "ਪੰਜਾਬੀ / Punjabi": "ਹੁਣੇ ਮਦਦ ਲਓ",
    "తెలుగు / Telugu": "ఇప్పుడే సాయం",
    "தமிழ் / Tamil": "உடனடி உதவி",
    "ଓଡ଼ିଆ / Odia": "ତୁରନ୍ତ ସହାୟତା ପାଆନ୍ତୁ",
    English: "Help Me Now",
  },
  "Local Support": {
    "मराठी / Marathi": "स्थानिक मदत",
    "हिन्दी / Hindi": "स्थानीय सहायता",
    "ਪੰਜਾਬੀ / Punjabi": "ਸਥਾਨਕ ਸਹਾਇਤਾ",
    "తెలుగు / Telugu": "స్థానిక మద్దతు",
    "தமிழ் / Tamil": "உள்ளூர் ஆதரவு",
    "ଓଡ଼ିଆ / Odia": "ସ୍ଥାନୀୟ ସହାୟତା",
    English: "Local Support",
  },
  Notifications: {
    "मराठी / Marathi": "सूचना",
    "हिन्दी / Hindi": "सूचनाएं",
    "ਪੰਜਾਬੀ / Punjabi": "ਸੂਚਨਾਵਾਂ",
    "తెలుగు / Telugu": "నోటిఫికేషన్లు",
    "தமிழ் / Tamil": "அறிவிப்புகள்",
    "ଓଡ଼ିଆ / Odia": "ସୂଚନାବଳୀ",
    English: "Notifications",
  },
  Profile: {
    "मराठी / Marathi": "माझे प्रोफाइल",
    "हिन्दी / Hindi": "प्रोफाइल",
    "ਪੰਜਾਬੀ / Punjabi": "ਪ੍ਰੋਫਾਈਲ",
    "తెలుగు / Telugu": "ప్రొఫైల్",
    "தமிழ் / Tamil": "சுயவிவரம்",
    "ଓଡ଼ିଆ / Odia": "ପ୍ରୋଫାଇଲ୍",
    English: "Profile",
  },

  // HEADINGS & CARD BANNERS
  "Today on Your Farm": {
    "मराठी / Marathi": "आज आपल्या शेतात",
    "हिन्दी / Hindi": "आज आपके खेत में",
    "ਪੰਜਾਬੀ / Punjabi": "ਅੱਜ ਤੁਹਾਡੇ ਖੇਤ ਵਿੱਚ",
    "తెలుగు / Telugu": "ఈరోజు మీ పొలంలో",
    "தமிழ் / Tamil": "இன்று உங்கள் பண்ணையில்",
    "ଓଡ଼ିଆ / Odia": "ଆଜି ଆପଣଙ୍କ ଚାଷ ଜମିରେ",
    English: "Today on Your Farm",
  },
  Namaskar: {
    "मराठी / Marathi": "नमस्कार",
    "हिन्दी / Hindi": "नमस्कार",
    "ਪੰਜਾਬੀ / Punjabi": "ਸਤਿ ਸ਼੍ਰੀ ਅਕਾਲ",
    "తెలుగు / Telugu": "నమస్కారం",
    "தமிழ் / Tamil": "வணக்கம்",
    "ଓଡ଼ିଆ / Odia": "ନମସ୍କାର",
    English: "Hello",
  },
  "Your Next Best Action": {
    "मराठी / Marathi": "तुमची पुढील सर्वोत्तम कृती",
    "हिन्दी / Hindi": "आपका अगला सबसे अच्छा कदम",
    "ਪੰਜਾਬੀ / Punjabi": "ਤੁਹਾਡਾ ਅਗਲਾ ਸਭ ਤੋਂ ਵਧੀਆ ਕਦਮ",
    "తెలుగు / Telugu": "మీ తదుపరి ఉత్తమ చర్య",
    "தமிழ் / Tamil": "உங்கள் അടുത്ത சிறந்த நடவடிக்கை",
    "ଓଡ଼ିଆ / Odia": "ଆପଣଙ୍କର ପରବର୍ତ୍ତї ସର୍ବୋତ୍ତମ ପଦକ୍ଷେପ",
    English: "Your Next Best Action",
  },
  "Tomorrow's Farm Advice": {
    "मराठी / Marathi": "उद्याचा शेती सल्ला",
    "हिन्दी / Hindi": "कल का कृषि परामर्श",
    "ਪੰਜਾਬੀ / Punjabi": "ਕੱਲ੍ਹ ਦੀ ਖੇਤੀ ਸਲਾਹ",
    "తెలుగు / Telugu": "రేపటి వ్యవసాయ సలహా",
    "தமிழ் / Tamil": "நாளை பண்ணை ஆலோசனை",
    "ଓଡ଼ିଆ / Odia": "ଆସନ୍ତାକାଲିର କୃଷି ପରାମର୍ଶ",
    English: "Tomorrow's Farm Advice",
  },
  "Crop Status": {
    "मराठी / Marathi": "पिकांची स्थिती",
    "हिन्दी / Hindi": "फसल की स्थिति",
    "ਪੰਜਾਬੀ / Punjabi": "ਫਸਲ ਦੀ ਸਥਿਤੀ",
    "తెలుగు / Telugu": "పంట పరిస్థితి",
    "தமிழ் / Tamil": "பயிர் நிலை",
    "ଓଡ଼ିଆ / Odia": "ଫସଲର ସ୍ଥିତି",
    English: "Crop Status",
  },
  "Market Update": {
    "मराठी / Marathi": "बाजार ताजी बातमी",
    "हिन्दी / Hindi": "मंडी की ताज़ा खबर",
    "ਪੰਜਾਬੀ / Punjabi": "ਮੰਡੀ ਦੀ ਨਵੀਂ ਜਾਣਕਾਰੀ",
    "తెలుగు / Telugu": "మార్కెట్ సమాచారం",
    "தமிழ் / Tamil": "சந்தை நேரலை",
    "ଓଡ଼ିଆ / Odia": "ତାଜା ମଣ୍ଡି ଖବର",
    English: "Market Update",
  },
  "Ask Your Farm Assistant": {
    "मराठी / Marathi": "आपल्या कृषी मित्राला विचारा",
    "हिन्दी / Hindi": "अपने कृषि मित्र से पूछें",
    "ਪੰਜਾਬੀ / Punjabi": "ਆਪਣੇ ਕ੍ਰਿਸ਼ੀ ਮਿੱਤਰ ਨੂੰ ਪੁੱਛੋ",
    "తెలుగు / Telugu": "మీ కృషి మిత్రను అడగండి",
    "தமிழ் / Tamil": "உங்கள் பண்ணை உதவியாளரிடம் கேட்கவும்",
    "ଓଡ଼ିଆ / Odia": "ଆପଣଙ୍କ କୃଷି ସହାୟକଙ୍କୁ ପଚାରନ୍ତୁ",
    English: "Ask Your Farm Assistant",
  },
  Language: {
    "मराठी / Marathi": "भाषा",
    "हिन्दी / Hindi": "भाषा",
    "ਪੰਜਾਬੀ / Punjabi": "ਭਾਸ਼ਾ",
    "తెలుగు / Telugu": "భాష",
    "தமிழ் / Tamil": "மொழி",
    "ଓଡ଼ିଆ / Odia": "ଭାଷା",
    English: "Language",
  },
  "Land Size": {
    "मराठी / Marathi": "जमिनीचे क्षेत्रफळ",
    "हिन्दी / Hindi": "जमीन का आकार",
    "ਪੰਜਾਬੀ / Punjabi": "ਜ਼ਮੀਨ ਦਾ ਆਕਾਰ",
    "తెలుగు / Telugu": "పొలం విస్తీర్ణం",
    "தமிழ் / Tamil": "நில அளவு",
    "ଓଡ଼ିଆ / Odia": "ଜମିର ଆକାର",
    English: "Land Size",
  },
  "Phone Number": {
    "मराठी / Marathi": "फोन नंबर",
    "हिन्दी / Hindi": "फ़ोन नंबर",
    "ਪੰਜਾਬੀ / Punjabi": "ਫੋਨ ਨੰਬਰ",
    "తెలుగు / Telugu": "ఫోన్ నంబర్",
    "தமிழ் / Tamil": "தொலைபேசி எண்",
    "ଓଡ଼ିଆ / Odia": "ଫୋନ୍ ନମ୍ବର",
    English: "Phone Number",
  },
  "Primary Crops": {
    "मराठी / Marathi": "प्रमुख पिके",
    "हिन्दी / Hindi": "मुख्य फसलें",
    "ਪੰਜਾਬੀ / Punjabi": "ਮੁੱਖ ਫਸਲਾਂ",
    "తెలుగు / Telugu": "ప్రధాన పంటలు",
    "தமிழ் / Tamil": "முதன்மை பயிர்கள்",
    "ଓଡ଼ିଆ / Odia": "ପ୍ରମୁଖ ଫସଲ",
    English: "Primary Crops",
  },
  "Crop Stage": {
    "मराठी / Marathi": "पिकाची अवस्था",
    "हिन्दी / Hindi": "फसल का चरण",
    "ਪੰਜਾਬੀ / Punjabi": "ਫਸਲ ਦਾ ਪੜਾਅ",
    "తెలుగు / Telugu": "పంట దశ",
    "தமிழ் / Tamil": "பயிர் நிலைமை",
    "ଓଡ଼ିଆ / Odia": "ଫସଲର ଅବସ୍ଥା",
    English: "Crop Stage",
  },
  "Accessibility settings": {
    "मराठी / Marathi": "सुलभता सेटिंग्ज",
    "हिन्दी / Hindi": "पहुंच-योग्यता सेटिंग्स",
    "ਪੰਜਾਬੀ / Punjabi": "ਸੁਖਾਲੀ ਵਰਤੋਂ ਦੀਆਂ ਸੈਟਿੰਗਾਂ",
    "తెలుగు / Telugu": "యాక్సెసిబిలిటీ సెట్టింగ్‌లు",
    "தமிழ் / Tamil": "அணுகல்தன்மை அமைப்புகள்",
    "ଓଡ଼ିଆ / Odia": "ସୁଲଭତା ସେଟିଂସ",
    English: "Accessibility settings",
  },

  // BUTTONS & ACTIONS
  "Why this recommendation?": {
    "मराठी / Marathi": "ही शिफारस का दिली?",
    "हिन्दी / Hindi": "यह सलाह क्यों?",
    "ਪੰਜਾਬੀ / Punjabi": "ਇਹ ਸਲਾਹ ਕਿਉਂ?",
    "తెలుగు / Telugu": "ఈ సిఫార్సు ఎందుకు?",
    "தமிழ் / Tamil": "ஏன் இந்த பரிந்துரை?",
    "ଓଡ଼ିଆ / Odia": "ଏହି ପରାମର୍ଶ କାହିଁକି?",
    English: "Why this recommendation?",
  },
  "Hide explanation": {
    "मराठी / Marathi": "स्पष्टीकरण लपवा",
    "हिन्दी / Hindi": "विवरण छिपाएं",
    "ਪੰਜਾਬੀ / Punjabi": "ਜਾਣਕਾਰੀ ਛੁਪਾਓ",
    "తెలుగు / Telugu": "వివరాలు దాచు",
    "தமிழ் / Tamil": "விளக்கத்தை மறைக்கவும்",
    "ଓଡ଼ିଆ / Odia": "ବିବରଣୀ ଲୁଚାନ୍ତୁ",
    English: "Hide explanation",
  },
  "Listen to Advice": {
    "मराठी / Marathi": "🎙️ सल्ला ऐका",
    "हिन्दी / Hindi": "🎙️ सलाह सुनें",
    "ਪੰਜਾਬੀ / Punjabi": "🎙️ ਸਲਾਹ ਸੁਣੋ",
    "తెలుగు / Telugu": "🎙️ సలహా వినండి",
    "தமிழ் / Tamil": "🎙️ ஆலோசனையைக் கேட்கவும்",
    "ଓଡ଼ିଆ / Odia": "🎙️ ପରାମର୍ଶ ଶୁଣନ୍ତୁ",
    English: "🎙️ Listen to Advice",
  },
  "Stop Audio": {
    "मराठी / Marathi": "⏹️ आवाज थांबवा",
    "हिन्दी / Hindi": "⏹️ ऑडियो रोकें",
    "ਪੰਜਾਬੀ / Punjabi": "⏹️ ਆਡੀਓ ਰੋਕੋ",
    "తెలుగు / Telugu": "⏹️ ఆడియో ఆపు",
    "தமிழ் / Tamil": "⏹️ ஆடியோவை நிறுத்து",
    "ଓଡ଼ିଆ / Odia": "⏹️ ଅଡିଓ ବନ୍ଦ କରନ୍ତୁ",
    English: "⏹️ Stop Audio",
  },
  "View Weather Plan": {
    "मराठी / Marathi": "हवामान योजना पहा",
    "हिन्दी / Hindi": "मौसम योजना देखें",
    "ਪੰਜਾਬੀ / Punjabi": "ਮੌਸਮ ਦੀ ਯੋਜਨਾ ਵੇਖੋ",
    "తెలుగు / Telugu": "వాతావరణ ప్రణాళిక చూడండి",
    "தமிழ் / Tamil": "வானிலை திட்டத்தைப் பார்க்கவும்",
    "ଓଡ଼ିଆ / Odia": "ପାଣିପାଗ ଯୋଜନା ଦେଖନ୍ତୁ",
    English: "View Weather Plan",
  },
  "Open My Farm": {
    "मराठी / Marathi": "माझे शेत उघडा",
    "हिन्दी / Hindi": "मेरा खेत खोलें",
    "ਪੰਜਾਬੀ / Punjabi": "ਮੇਰਾ ਖੇਤ ਖੋਲ੍ਹੋ",
    "తెలుగు / Telugu": "నా పొలం తెరవండి",
    "தமிழ் / Tamil": "என் பண்ணையை திறக்கவும்",
    "ଓଡ଼ିଆ / Odia": "ମୋର ଚାଷ ଜମି ଖୋଲନ୍ତୁ",
    English: "Open My Farm",
  },
  "Should I Sell Now?": {
    "मराठी / Marathi": "मी आता विक्री करावी का?",
    "हिन्दी / Hindi": "क्या मुझे अभी बेचना चाहिए?",
    "ਪੰਜਾਬੀ / Punjabi": "ਕੀ ਮੈਨੂੰ ਹੁਣ ਵੇਚਣਾ ਚਾਹੀਦਾ ਹੈ?",
    "తెలుగు / Telugu": "నేను ఇప్పుడు అమ్మాలా?",
    "தமிழ் / Tamil": "இப்போது விற்க வேண்டுமா?",
    "ଓଡ଼ିଆ / Odia": "ମୁଁ ଆଜି ବିକ୍ରି କରିବି କି?",
    English: "Should I Sell Now?",
  },
  "Edit Profile Details": {
    "मराठी / Marathi": "प्रोफाइल संपादित करा",
    "हिन्दी / Hindi": "प्रोफ़ाइल संपादित करें",
    "ਪੰਜਾਬੀ / Punjabi": "ਪ੍ਰੋਫਾਈਲ ਸੋਧੋ",
    "తెలుగు / Telugu": "ప్రొఫైల్ సవరించండి",
    "தமிழ் / Tamil": "சுயவிவரத்தைத் திருத்தவும்",
    "ଓଡ଼ିଆ / Odia": "ପ୍ରୋଫାଇଲ୍ ସଂଶୋଧନ କରନ୍ତୁ",
    English: "Edit Profile Details",
  },
  "Cancel Editing": {
    "मराठी / Marathi": "संपादन रद्द करा",
    "हिन्दी / Hindi": "संपादन रद्द करें",
    "ਪੰਜਾਬੀ / Punjabi": "ਸੋਧ ਰੱਦ ਕਰੋ",
    "తెలుగు / Telugu": "రద్దు చేయి",
    "தமிழ் / Tamil": "ரத்துசெய்",
    "ଓଡ଼ିଆ / Odia": "ସଂଶୋଧନ ରଦ୍ଦ କରନ୍ତୁ",
    English: "Cancel Editing",
  },
  "From information to action": {
    "मराठी / Marathi": "माहितीकडून कृतीकडे",
    "हिन्दी / Hindi": "सूचना से कार्रवाई तक",
    "ਪੰਜਾਬੀ / Punjabi": "ਜਾਣਕਾਰੀ ਤੋਂ ਕਾਰਵਾਈ ਤੱਕ",
    "తెలుగు / Telugu": "సమాచారం నుండి కార్యాచరణ వరకు",
    "தமிழ் / Tamil": "தகவலிலிருந்து நடவடிக்கை வரை",
    "ଓଡ଼ିଆ / Odia": "ସୂଚନାରୁ କାର୍ଯ୍ୟାନୁଷ୍ଠାନ",
    English: "From information to action",
  },
  "Your Farm. Your Language.": {
    "मराठी / Marathi": "तुमचे शेत. तुमची भाषा.",
    "हिन्दी / Hindi": "आपका खेत। आपकी भाषा।",
    "ਪੰਜਾਬੀ / Punjabi": "ਤੁਹਾਡਾ ਖੇਤ। ਤੁਹਾਡੀ ਭਾਸ਼ਾ।",
    "తెలుగు / Telugu": "మీ పొలం. మీ భాష.",
    "தமிழ் / Tamil": "உங்கள் பண்ணை. உங்கள் மொழி.",
    "ଓଡ଼ିଆ / Odia": "ଆପଣଙ୍କ ଚାଷ, ଆପଣଙ୍କ ଭାଷା।",
    English: "Your Farm. Your Language.",
  },
  "The Right Decision": {
    "मराठी / Marathi": "योग्य निर्णय",
    "हिन्दी / Hindi": "सही निर्णय",
    "ਪੰਜਾਬੀ / Punjabi": "ਸਹੀ ਫ਼ੈਸਲਾ",
    "తెలుగు / Telugu": "సరైన నిర్ణయం",
    "தமிழ் / Tamil": "சரியான முடிவு",
    "ଓଡ଼ିଆ / Odia": "ସଠିକ୍ ନିର୍ଣ୍ଣୟ",
    English: "The Right Decision",
  },
  "at the Right Time.": {
    "मराठी / Marathi": "योग्य वेळी.",
    "हिन्दी / Hindi": "सही समय पर।",
    "ਪੰਜਾਬੀ / Punjabi": "ਸਹੀ ਸਮੇਂ 'ਤੇ।",
    "తెలుగు / Telugu": "సరైన సమయంలో.",
    "தமிழ் / Tamil": "சரியான நேரத்தில்.",
    "ଓଡ଼ିଆ / Odia": "ସଠିକ୍ ସମୟରେ।",
    English: "at the Right Time.",
  },
  "Fasal Mitra combines crop intelligence, weather insights, market trends and early-risk detection to help farmers take the right action before problems become losses.": {
    "मराठी / Marathi": "फसल मित्र पीक बुद्धिमत्ता, हवामान अंतर्दृष्टी, बाजारातील कल आणि लवकर जोखीम शोधणे एकत्र करते जेणेकरून शेतकऱ्यांना समस्यांचे नुकसान होण्यापूर्वी योग्य पावले उचलण्यास मदत होईल.",
    "हिन्दी / Hindi": "फसल मित्र फसल खुफिया, मौसम की जानकारी, बाजार के रुझान और शुरुआती जोखिम का पता लगाने को जोड़ती है ताकि किसानों को समस्याओं के नुकसान बनने से पहले सही कार्रवाई करने में मदद मिल सके।",
    "ਪੰਜਾਬੀ / Punjabi": "ਫਸਲ ਮਿੱਤਰ ਫਸਲ ਦੀ ਸੂਝ, ਮੌਸਮ ਦੀ ਜਾਣਕਾਰੀ, ਮੰਡੀ ਦੇ ਰੁਝਾਨ ਅਤੇ ਸ਼ੁਰੂਆਤੀ ਜੋਖਮ ਦੀ ਪਛਾਣ ਨੂੰ ਜੋੜਦਾ ਹੈ ਤਾਂ ਜੋ ਕਿਸਾਨਾਂ ਨੂੰ ਨੁਕਸਾਨ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਸਹੀ ਕਦਮ ਚੁੱਕਣ ਵਿੱਚ ਮਦद ਮਿਲ सके।",
    "తెలుగు / Telugu": "పంటల సమాచారం, వాతావరణం, మార్కెట్ పోకడలు మరియు ముందస్తు ప్రమాదాల గుర్తింపును ఫసల్ మిత్ర అందిస్తుంది, తద్వారా సమస్యలు నష్టాలుగా మారకముందే రైతులు సరైన నిర్ణయం తీసుకోవచ్చు.",
    "தமிழ் / Tamil": "பயிரின் நுண்ணறிவு, வானிலை தகவல்கள், சந்தை போக்குகள் மற்றும் ஆரம்ப ஆபத்து கண்டறிதல் ஆகியவற்றை ஃபசல் மித்ரா இணைக்கிறது, இதனால் விவசாயிகளுக்கு நஷ்டம் ஏற்படுவதற்கு முன்பு சரியான நடவடிக்கை எடுக்க உதவுகிறது.",
    "ଓଡ଼ିଆ / Odia": "ଫସଲ ମିତ୍ର ଫସଲ ସୂଚନା, ପାଣିପାଗ ପୂର୍ବାନୁମାନ, ବଜାର ଚଳନ ଏବଂ ପ୍ରାରମ୍ଭିକ ବିପଦ ଚିହ୍ନଟକୁ ଏକତ୍ର କରି ଚାଷୀମାନଙ୍କୁ କ୍ଷତି ହେବା ପୂର୍ବରୁ ସଠିକ୍ ପଦକ୍ଷେପ ନେବାରେ ସାହାଯ୍ୟ କରେ।",
    English: "Fasal Mitra combines crop intelligence, weather insights, market trends and early-risk detection to help farmers take the right action before problems become losses.",
  },
  "Continue as Farmer": {
    "मराठी / Marathi": "शेतकरी म्हणून पुढे जा",
    "हिन्दी / Hindi": "किसान के रूप में जारी रखें",
    "ਪੰਜਾਬੀ / Punjabi": "ਕਿਸਾਨ ਵਜੋਂ ਅੱगे ਵਧੋ",
    "తెలుగు / Telugu": "రైతుగా కొనసాగండి",
    "தமிழ் / Tamil": "விவசாயியாக தொடரவும்",
    "ଓଡ଼ିଆ / Odia": "ଚାଷୀ ଭାବରେ ଆଗକୁ ବଢନ୍ତୁ",
    English: "Continue as Farmer",
  },
  "Continue as Agriculture Officer": {
    "मराठी / Marathi": "कृषी अधिकारी म्हणून पुढे जा",
    "हिन्दी / Hindi": "कृषि अधिकारी के रूप में जारी रखें",
    "ਪੰਜਾਬੀ / Punjabi": "ਖੇਤੀਬਾੜੀ ਅਧਿਕਾਰੀ ਵਜੋਂ ਅੱगे ਵਧੋ",
    "తెలుగు / Telugu": "వ్యవసాయ అధికారిగా కొనసాగండి",
    "தமிழ் / Tamil": "விவசாய அதிகாரியாக தொடரவும்",
    "ଓଡ଼ିଆ / Odia": "କୃଷି ଅଧିକାରୀ ଭାବରେ ଆଗକୁ ବଢନ୍ତୁ",
    English: "Continue as Agriculture Officer",
  },
  "🎙️ Voice support · 🌐 Regional languages · 📶 Works on low network": {
    "मराठी / Marathi": "🎙️ व्हॉइस सपोर्ट · 🌐 प्रादेशिक भाषा · 📶 कमी नेटवर्कवर देखील कार्यरत",
    "हिन्दी / Hindi": "🎙️ आवाज सहायता · 🌐 क्षेत्रीय भाषाएं · 📶 कम नेटवर्क पर भी काम करे",
    "ਪੰਜਾਬੀ / Punjabi": "🎙️ ਆਵਾਜ਼ ਸਹਾਇਤਾ · 🌐 ਖੇਤਰੀ ਭਾਸ਼ਾਵਾਂ · 📶 ਘੱਟ ਨੈੱਟਵਰਕ 'ਤੇ ਵੀ ਚੱਲੇ",
    "తెలుగు / Telugu": "🎙️ వాయిస్ సపోర్ట్ · 🌐 ప్రాంతీయ భాషలు · 📶 తక్కువ సిగ్నల్‌లో కూడా పనిచేస్తుంది",
    "தமிழ் / Tamil": "🎙️ குரல் ஆதரவு · 🌐 வட்டார மொழிகள் · 📶 குறைந்த சிக்னலிலும் இயங்கும்",
    "ଓଡ଼ିଆ / Odia": "🎙️ ସ୍ୱର ସହାୟତା · 🌐 ଆଞ୍ଚଳିକ ଭାଷା · 📶 ଦୁର୍ବଳ ନେଟୱର୍କରେ ମଧ୍ୟ କାର୍ଯ୍ୟକ୍ଷମ",
    English: "🎙️ Voice support · 🌐 Regional languages · 📶 Works on low network",
  },
  "Three pillars": {
    "मराठी / Marathi": "तीन मुख्य स्तंभ",
    "हिन्दी / Hindi": "तीन स्तंभ",
    "ਪੰਜਾਬੀ / Punjabi": "ਤਿੰਨ ਥੰਮ੍ਹ",
    "తెలుగు / Telugu": "మూడు స్తంభాలు",
    "தமிழ் / Tamil": "மூன்று தூண்கள்",
    "ଓଡ଼ିଆ / Odia": "ତିନୋଟି ମୁଖ୍ୟ ସ୍ତମ୍ଭ",
    English: "Three pillars",
  },
  "Smart Advice": {
    "मराठी / Marathi": "स्मार्ट सल्ला",
    "हिन्दी / Hindi": "स्मार्ट सलाह",
    "ਪੰਜਾਬੀ / Punjabi": "ਸਮਾਰਟ ਸਲਾਹ",
    "తెలుగు / Telugu": "తెలివైన సలహా",
    "தமிழ் / Tamil": "புத்திசாலித்தனமான ஆலோசனை",
    "ଓଡ଼ିଆ / Odia": "ସ୍ମାର୍ଟ ପରାମର୍ଶ",
    English: "Smart Advice",
  },
  "Personalized recommendations built from your crop, stage, soil and weather — not generic tips.": {
    "मराठी / Marathi": "तुमचे पीक, टप्पा, माती आणि हवामानावर आधारित वैयक्तिकृत सल्ला - सामान्य टिप्स नाहीत.",
    "हिन्दी / Hindi": "आपकी फसल, चरण, मिट्टी और मौसम से बनी व्यक्तिगत सिफारिशें - सामान्य युक्तियां नहीं।",
    "ਪੰਜਾਬੀ / Punjabi": "ਤੁਹਾਡੀ ਫਸਲ, ਪੜਾਅ, ਮਿੱਟੀ ਅਤੇ ਮੌਸਮ ਦੇ ਅਧਾਰ 'ਤੇ ਤਿਆਰ ਕੀਤੀਆਂ ਸਲਾਹਾਂ - ਆਮ ਨੁਸਖੇ ਨਹੀਂ।",
    "తెలుగు / Telugu": "మీ పంట, దశ, నేల మరియు వాతావరణం ఆధారంగా వ్యక్తిగతీకరించిన సలహాలు - సాధారణ చిట్కాలు కావు.",
    "தமிழ் / Tamil": "உங்கள் பயிர், பருவம், மண் மற்றும் வானிலை ஆகியவற்றிலிருந்து உருவாக்கப்பட்ட தனிப்பயனாக்கப்பட்ட பரிந்துரைகள் - பொதுவான குறிப்புகள் அல்ல.",
    "ଓଡ଼ିଆ / Odia": "ଆପଣଙ୍କ ଫସଲ, ଅବସ୍ଥା, ମାଟି ଏବଂ ପାଣିପାଗ ଉପରେ ଆଧାରିତ ବ୍ୟକ୍ତିଗତ ପରାମର୍ଶ - କୌଣସି ସାଧାରଣ ଟିପ୍ସ ନୁହେଁ।",
    English: "Personalized recommendations built from your crop, stage, soil and weather — not generic tips.",
  },
  "Early Warning": {
    "मराठी / Marathi": "पूर्वसूचना",
    "हिन्दी / Hindi": "पूर्व चेतावनी",
    "ਪੰਜਾਬੀ / Punjabi": "ਮੁੱਢਲੀ ਚੇਤਾਵनी",
    "తెలుగు / Telugu": "ముందస్తు హెచ్చరిక",
    "தமிழ் / Tamil": "ஆரம்ப எச்சரிக்கை",
    "ଓଡ଼ିଆ / Odia": "ପ୍ରାରମ୍ଭିକ ସୂଚନା",
    English: "Early Warning",
  },
  "Detect pest, weather and price risks early, while there is still time to prevent the loss.": {
    "मराठी / Marathi": "नुकसान टाळण्यासाठी वेळ असताना कीड, हवामान आणि किमतीच्या जोखमी लवकर ओळखा.",
    "हिन्दी / Hindi": "नुकसान को रोकने के लिए समय रहते कीट, मौसम और मूल्य जोखिमों का जल्दी पता लगाएं।",
    "ਪੰਜਾਬੀ / Punjabi": "ਨੁਕਸਾਨ ਨੂੰ ਰੋਕਣ ਲਈ ਸਮੇਂ ਸਿਰ ਕੀੜੇ, ਮੌਸਮ ਅਤੇ ਕੀਮਤ ਦੇ ਜੋਖਮਾਂ ਦਾ ਪਹਿਲਾਂ ਹੀ ਪਤਾ ਲਗਾਓ।",
    "తెలుగు / Telugu": "నష్టాన్ని నివారించడానికి సమయం ఉండగానే తెగుళ్లు, వాతావరణం మరియు ధరల ప్రమాదాలను గుర్తించండి.",
    "தமிழ் / Tamil": "நஷ்டத்தைத் தடுக்க இன்னும் நேரம் இருக்கும்போதே பூச்சி, வானிலை மற்றும் விலை அபாயங்களை முன்கூட்டியே கண்டறியவும்.",
    "ଓଡ଼ିଆ / Odia": "କ୍ଷତି ହେବା ପୂର୍ବରୁ ରୋଗପୋକ, ପାଣିପାଗ ଏବଂ ମୂଲ୍ୟର ବିପଦକୁ ଶୀଘ୍ର ଚିହ୍ନଟ କରନ୍ତୁ।",
    English: "Detect pest, weather and price risks early, while there is still time to prevent the loss.",
  },
  "Timely Support": {
    "मराठी / Marathi": "वेळेवर मदत",
    "हिन्दी / Hindi": "सामयिक सहायता",
    "ਪੰਜਾਬੀ / Punjabi": "ਸਮੇਂ ਸਿਰ ਸਹਾਇਤਾ",
    "తెలుగు / Telugu": "సమయానికి మద్దతు",
    "தமிழ் / Tamil": "சரியான நேர ஆதரவு",
    "ଓଡ଼ିଆ / Odia": "ସଠିକ୍ ସମୟରେ ସହାୟତା",
    English: "Timely Support",
  },
  "Connect farmers to officers, schemes and help centres the moment distress signals appear.": {
    "मराठी / Marathi": "संकटाचे संदेश येताच शेतकऱ्यांना अधिकारी, सरकारी योजना आणि मदत केंद्रांशी जोडा.",
    "हिन्दी / Hindi": "संकट के संकेत मिलते ही किसानों को अधिकारियों, योजनाओं और सहायता केंद्रों से जोड़ें।",
    "ਪੰਜਾਬੀ / Punjabi": "ਮੁਸ਼ਕਲ ਦੇ ਸੰਕੇਤ ਮਿਲਦੇ ਹੀ ਕਿਸਾਨਾਂ ਨੂੰ ਅਧਿਕਾਰੀਆਂ, ਯੋਜਨਾਵਾਂ ਅਤੇ ਸਹਾਇਤਾ ਕੇਂਦਰਾਂ ਨਾਲ ਜੋੜੋ।",
    "తెలుగు / Telugu": "క్లిష్ట పరిస్థితుల సంకేతాలు కనిపించిన వెంటనే రైతులను అధికారులు, పథకాలు మరియు సహాయ కేంద్రాలకు అనుసంధానించండి.",
    "தமிழ் / Tamil": "துன்ப சமிக்ஞைகள் தோன்றியவுடன் விவசாயிகளை அதிகாரிகள், திட்டங்கள் மற்றும் உதவி மையங்களுடன் இணைக்கவும்.",
    "ଓଡ଼ିଆ / Odia": "ସଂକଟର ସୂଚନା ମିଳିବା ମାତ୍ରେ ଚାଷୀମାନଙ୍କୁ କର୍ମଚାରୀ, ଯୋଜନା ଏବଂ ସହାୟତା କେନ୍ଦ୍ର ସହିତ ସଂଯୋଗ କରନ୍ତୁ।",
    English: "Connect farmers to officers, schemes and help centres the moment distress signals appear.",
  },
  "Advise. Alert. Support.": {
    "मराठी / Marathi": "सल्ला. इशारा. मदत.",
    "हिन्दी / Hindi": "सलाह। चेतावनी। सहायता।",
    "ਪੰਜਾਬੀ / Punjabi": "ਸਲਾਹ। ਚੇਤਾਵਨੀ। ਸਹਾਇਤਾ।",
    "తెలుగు / Telugu": "సలహా. హెచ్చరిక. మద్దతు.",
    "தமிழ் / Tamil": "ஆலோசனை. எச்சரிக்கை. ஆதரவு.",
    "ଓଡ଼ିଆ / Odia": "ପରାମର୍ଶ। ସତର୍କତା। ସହାୟତା।",
    English: "Advise. Alert. Support.",
  },
  "How it works": {
    "मराठी / Marathi": "हे कसे कार्य करते",
    "हिन्दी / Hindi": "यह कैसे काम करता है",
    "ਪੰਜਾਬੀ / Punjabi": "ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ",
    "తెలుగు / Telugu": "ఇది ఎలా పనిచేస్తుంది",
    "தமிழ் / Tamil": "இது எப்படி இயங்குகிறது",
    "ଓଡ଼ିଆ / Odia": "ଏହା କિପରି କାମ କରେ",
    English: "How it works",
  },
  "Four simple steps, then Fasal Mitra keeps watching your farm for you.": {
    "मराठी / Marathi": "चार सोप्या पायऱ्या, त्यानंतर फसल मित्र आपल्या शेतावर लक्ष ठेवेल.",
    "हिन्दी / Hindi": "चार आसान कदम, फिर फसल मित्र आपके लिए आपके खेत की निगरानी रखता है।",
    "ਪੰਜਾਬੀ / Punjabi": "ਚਾਰ ਸੌਖੇ ਕਦਮ, ਫਿਰ ਫਸਲ ਮਿੱਤਰ ਤੁਹਾਡੇ ਲਈ ਤੁਹਾਡੇ ਖੇਤ ਦੀ ਨਿਗਰਾਨੀ ਰੱਖਦਾ ਹੈ।",
    "తెలుగు / Telugu": "నాలుగు సులభమైన దశలు, ఆపై మీ పొలాన్ని ఫసల్ మిత్ర నిరంతరం పర్యవేక్షిస్తుంది.",
    "தமிழ் / Tamil": "நான்கு எளிய படிகள், பின்னர் ஃபசல் மித்ரா உங்களுக்காக உங்கள் பண்ணையை கண்காணிக்கும்.",
    "ଓଡ଼ିଆ / Odia": "ଚାରୋଟି ସହଜ ପଦକ୍ଷେପ, ତା'ପରେ ଫସଲ ମିତ୍ର ଆପଣଙ୍କ ପାଇଁ ଚାଷ ଜମିର ଯତ୍ନ ନେବ।",
    English: "Four simple steps, then Fasal Mitra keeps watching your farm for you.",
  },
  "Tell us about your farm": {
    "मराठी / Marathi": "आम्हाला आपल्या शेताबद्दल सांगा",
    "हिन्दी / Hindi": "हमें अपने खेत के बारे में बताएं",
    "ਪੰਜਾਬੀ / Punjabi": "ਸਾਨੂੰ ਆਪਣੇ ਖੇਤ ਬਾਰੇ ਦੱਸੋ",
    "తెలుగు / Telugu": "మీ పొలం వివరాలు మాకు తెలియజేయండి",
    "தமிழ் / Tamil": "உங்கள் பண்ணையைப் பற்றி எங்களிடம் கூறுங்கள்",
    "ଓଡ଼ିଆ / Odia": "ଆମକୁ ଆପଣଙ୍କ ଚାଷ ଜମି ବିଷୟରେ କୁହନ୍ତୁ",
    English: "Tell us about your farm",
  },
  "We understand your crop and conditions": {
    "मराठी / Marathi": "आम्ही तुमचे पीक आणि परिस्थिती समजून घेतो",
    "हिन्दी / Hindi": "हम आपकी फसल और परिस्थितियों को समझते हैं",
    "ਪੰਜਾਬੀ / Punjabi": "ਅਸੀਂ ਤੁਹਾਡੀ ਫਸਲ ਅਤੇ ਸਥਿਤੀਆਂ ਨੂੰ سمجھਦੇ ਹਾਂ",
    "తెలుగు / Telugu": "మేము మీ పంట మరియు పరిస్థితులను అర్థం చేసుకుంటాము",
    "தமிழ் / Tamil": "உங்கள் பயிர் மற்றும் சூழ்நிலைகளை நாங்கள் புரிந்துகொள்கிறோம்",
    "ଓଡ଼ିଆ / Odia": "ଆମେ ଆପଣଙ୍କ ଫସଲ ଏବଂ ସ୍ଥିତିକୁ ବୁଝୁ",
    English: "We understand your crop and conditions",
  },
  "Receive personalized advice": {
    "मराठी / Marathi": "वैयक्तिकृत सल्ला मिळवा",
    "हिन्दी / Hindi": "व्यक्तिगत सलाह प्राप्त करें",
    "ਪੰਜਾਬੀ / Punjabi": "ਵਿਅਕਤੀਗਤ ਸਲਾਹ ਪ੍ਰਾਪत ਕਰੋ",
    "తెలుగు / Telugu": "వ్యక్తిగతీకరించిన సలహాలు పొందండి",
    "தமிழ் / Tamil": "தனிப்பயனாக்கப்பட்ட ஆலோசனையைப் பெறுங்கள்",
    "ଓଡ଼ିଆ / Odia": "ବ୍ୟକ୍ତିଗତ ପରାମର୍ଶ ପାଆନ୍ତୁ",
    English: "Receive personalized advice",
  },
  "Get early warnings before problems become severe": {
    "मराठी / Marathi": "समस्या गंभीर होण्यापूर्वी पूर्वसूचना मिळवा",
    "हिन्दी / Hindi": "समस्याएं गंभीर होने से पहले शुरुआती चेतावनी प्राप्त करें",
    "ਪੰਜਾਬੀ / Punjabi": "ਸਮੱਸਿਆਵਾਂ ਗੰਭੀਰ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਸ਼ੁਰੂਆਤੀ ਚੇਤਾਵਨੀਆਂ ਪ੍ਰਾਪਤ ਕਰੋ",
    "తెలుగు / Telugu": "సమస్యలు తీవ్రం కాకముందే హెచ్చరికలు పొందండి",
    "தமிழ் / Tamil": "பிரச்சினைகள் தீவிரமடைவதற்கு முன்பு ஆரம்ப எச்சரிக்கைகளைப் பெறுங்கள்",
    "ଓଡ଼ିଆ / Odia": "ସମସ୍ୟା ଗୁରୁତର ହେବା ପୂର୍ବରୁ ପ୍ରାରମ୍ଭିକ ସତର୍କତା ସୂଚନା ପାଆନ୍ତୁ",
    English: "Get early warnings before problems become severe",
  },
  "From Warning to Prevention · Prototype experience": {
    "मराठी / Marathi": "इशाऱ्याकडून प्रतिबंधाकडे · नमुना अनुभव",
    "हिन्दी / Hindi": "चेतावनी से रोकथाम तक · प्रोटोटाइप अनुभव",
    "ਪੰਜਾਬੀ / Punjabi": "ਚੇਤਾਵਨੀ ਤੋਂ ਰੋਕਥਾਮ ਤੱਕ · ਪ੍ਰੋਟੋਟਾਈਪ ਅਨੁਭਵ",
    "తెలుగు / Telugu": "హెచ్చరిక నుండి నివారణ వరకు · నమూనా అనుభవం",
    "தமிழ் / Tamil": "எச்சரிக்கையிலிருந்து தடுப்பு வரை · முன்மாதிரி அனுபவம்",
    "ଓଡ଼ିଆ / Odia": "ସତର୍କତାରୁ ନିରାକରଣ · ପ୍ରୋଟୋଟାଇପ୍ ଅନୁଭବ",
    English: "From Warning to Prevention · Prototype experience",
  },
  "Check soil moisture tomorrow morning before irrigating.": {
    "मराठी / Marathi": "पाणी देण्यापूर्वी उद्या सकाळी जमिनीतील ओलावा तपासा.",
    "हिन्दी / Hindi": "सिंचाई करने से पहले कल सुबह मिट्टी की नमी की जांच करें.",
    "ଓଡ଼ିଆ / Odia": "ଜଳସେଚନ କରିବା ପୂର୍ବରୁ ଆସନ୍ତାକାଲି ସକାଳେ ମାଟିର ଆଦ୍ରତା ଯାଞ୍ଚ କରନ୍ତୁ।",
    English: "Check soil moisture tomorrow morning before irrigating.",
  },
  "Rainfall has been lower than expected in the last few days, so your crop may need water. Soil moisture in your area has dropped by 18% this week.": {
    "मराठी / Marathi": "गेल्या काही दिवसांत अपेक्षेपेक्षा कमी पाऊस झाला आहे, त्यामुळे तुमच्या पिकाला पाण्याची गरज भासू शकते. या आठवड्यात तुमच्या परिसरातील जमिनीतील ओलावा १८% कमी झाला आहे.",
    "हिन्दी / Hindi": "पिछले कुछ दिनों में उम्मीद से कम बारिश हुई है, इसलिए आपकी फसल को पानी की आवश्यकता हो सकती है। इस सप्ताह आपके क्षेत्र में मिट्टी की नमी 18% गिर गई है।",
    "ଓଡ଼ିଆ / Odia": "ବିଗତ କିଛି ଦିନ ମଧ୍ୟରେ ଆଶାଠାରୁ କମ୍ ବର୍ଷା ହୋଇଛି, ତେଣୁ ଆପଣଙ୍କ ଫସଲକୁ ପାଣି ଆବଶ୍ୟକ ହୋଇପାରେ। ଏହି ସପ୍ତାହରେ ଆପଣଙ୍କ ଅଞ୍ଚଳରେ ମାଟିର ଆଦ୍ରତା ୧୮% ହ୍ରାସ ପାଇଛି।",
    English: "Rainfall has been lower than expected in the last few days, so your crop may need water. Soil moisture in your area has dropped by 18% this week.",
  },
  "Best done between 6 AM and 9 AM": {
    "मराठी / Marathi": "सकाळी ६ ते ९ दरम्यान करणे सर्वोत्तम",
    "हिन्दी / Hindi": "सुबह 6 बजे से 9 बजे के बीच करना सबसे अच्छा रहेगा",
    "ଓଡ଼ିଆ / Odia": "ସକାଳ ୬:୦୦ ରୁ ୯:୦୦ ମଧ୍ୟରେ କରିବା ସର୍ବୋତ୍ତମ",
    English: "Best done between 6 AM and 9 AM",
  },
  "Skip irrigation tonight to avoid root waterlogging": {
    "मराठी / Marathi": "मुळे कुजू नये म्हणून आज रात्री पाणी देणे टाळा",
    "हिन्दी / Hindi": "जड़ों में जलभराव से बचने के लिए आज रात सिंचाई न करें",
    "ଓଡ଼ିଆ / Odia": "ଚେର ନଷ୍ଟ ହେବାରୁ ରକ୍ଷା କରିବା ପାଇଁ ଆଜି ରାତିରେ ଜଳସେଚନ ବନ୍ଦ ରଖନ୍ତୁ",
    English: "Skip irrigation tonight to avoid root waterlogging",
  },
  "Keep harvested crops sheltered under waterproof cover": {
    "मराठी / Marathi": "काढणी केलेले पीक वॉटरप्रूफ कव्हरखाली सुरक्षित ठेवा",
    "हिन्दी / Hindi": "कटी हुई फसल को वाटरप्रूफ कवर के नीचे सुरक्षित रखें",
    "ଓଡ଼ିଆ / Odia": "ଅମଳ ହୋଇଥିବା ଫସଲକୁ ଜଳରୋଧକ କଭର ତଳେ ସୁରକ୍ଷିତ ରଖନ୍ତୁ",
    English: "Keep harvested crops sheltered under waterproof cover",
  },
  "Clear field drainage channels to prevent water accumulation": {
    "मराठी / Marathi": "शेतात पाणी साचू नये म्हणून पाण्याचे चर मोकळे करा",
    "हिन्दी / Hindi": "जलभराव रोकने के लिए खेत की जल निकासी नालियों को साफ करें",
    "ଓଡ଼ିଆ / Odia": "ଜଳ ଜମି ରହିବା ରୋକିବା ପାଇଁ ଜମିର ଜଳ ନିଷ୍କାସନ ନାଳ ସଫା କରନ୍ତୁ",
    English: "Clear field drainage channels to prevent water accumulation",
  },
  "Irrigate early in the morning when wind is calm": {
    "मराठी / Marathi": "वारा शांत असताना सकाळी लवकर पाणी द्या",
    "हिन्दी / Hindi": "सुबह जल्दी सिंचाई करें जब हवा शांत हो",
    "ଓଡ଼ିଆ / Odia": "ସକାଳେ ପବନ ଶାନ୍ତ ଥିବା ବେଳେ ଶୀଘ୍ର ଜଳସେଚନ କରନ୍ତୁ",
    English: "Irrigate early in the morning when wind is calm",
  },
  "Stake tall crop stalks against lodging": {
    "मराठी / Marathi": "उंच पिके कोसळू नयेत म्हणून त्यांना आधार द्या",
    "हिन्दी / Hindi": "फसलों को गिरने से बचाने के लिए सहारा दें",
    "ଓଡ଼ିଆ / Odia": "ଲମ୍ବା ଫସଲଗୁଡିକୁ ପଡିଯିବାରୁ ରକ୍ଷା କରିବା ପାଇଁ ଆଧାର ବା ବାଡ଼ ଦିଅନ୍ତୁ",
    English: "Stake tall crop stalks against lodging",
  },
  "Irrigate normally if soil surface is dry": {
    "मराठी / Marathi": "जमिनीची वरची पातळी सुकली असल्यास नेहमीप्रमाणे पाणी द्या",
    "हिन्दी / Hindi": "यदि मिट्टी की ऊपरी परत सूखी हो तो सामान्य रूप से सिंचाई करें",
    "ଓଡ଼ିଆ / Odia": "ଯଦି ମାଟିର ଉପରିଭାଗ ଶୁଖିଲା ଥାଏ ତେବେ ସାଧାରଣ ଭାବରେ ଜଳସେଚନ କରନ୍ତୁ",
    English: "Irrigate normally if soil surface is dry",
  },
  "Safe conditions for weeding & intercultural operations": {
    "मराठी / Marathi": "तण काढणे आणि आंतरमशागतीसाठी सुरक्षित परिस्थिती",
    "हिन्दी / Hindi": "निराई और गुड़ाई के लिए सुरक्षित परिस्थितियाँ",
    "ଓଡ଼ିଆ / Odia": "ଘାସ ସଫା କରିବା ଏବଂ କୃଷି କାର୍ଯ୍ୟ ପାଇଁ ସୁରକ୍ଷିତ ସ୍ଥିତି",
    English: "Safe conditions for weeding & intercultural operations",
  },
  "Good sunlight available for harvest drying": {
    "मराठी / Marathi": "पीक सुकवण्यासाठी उत्तम ऊन उपलब्ध",
    "हिन्दी / Hindi": "फसल सुखाने के लिए अच्छी धूप उपलब्ध है",
    "ଓଡ଼ିଆ / Odia": "ଅମଳ ଫସଲ ଶୁଖାଇବା ପାଇଁ ଉତ୍ତମ ସୂର୍ଯ୍ୟକିରଣ ଉପଲବ୍ଧ",
    English: "Good sunlight available for harvest drying",
  },
  "Good Health": {
    "मराठी / Marathi": "उत्तम आरोग्य",
    "हिन्दी / Hindi": "अच्छा स्वास्थ्य",
    "ଓଡ଼ିଆ / Odia": "ଉତ୍ତମ ସ୍ୱାସ୍ଥ୍ୟ",
    English: "Good Health",
  },
  "Stage": {
    "मराठी / Marathi": "अवस्था",
    "हिन्दी / Hindi": "चरण",
    "ଓଡ଼ିଆ / Odia": "ଅବସ୍ଥା",
    English: "Stage",
  },
  "Location": {
    "मराठी / Marathi": "ठिकाण",
    "हिन्दी / Hindi": "स्थान",
    "ଓଡ଼ିଆ / Odia": "ସ୍ଥାନ",
    English: "Location",
  },
  "Registered Land": {
    "मराठी / Marathi": "नोंदणीकृत जमीन",
    "हिन्दी / Hindi": "पंजीकृत भूमि",
    "ଓଡ଼ିଆ / Odia": "ପଞ୍ଜୀକୃତ ଜମି",
    English: "Registered Land",
  },
  "Speak or type in your language. Krishi Mitra answers in simple words.": {
    "मराठी / Marathi": "तुमच्या भाषेत बोला किंवा लिहा. कृषी मित्र सोप्या शब्दांत उत्तरे देईल.",
    "हिन्दी / Hindi": "अपनी भाषा में बोलें या लिखें। कृषि मित्र सरल शब्दों में उत्तर देगा।",
    "ଓଡ଼ିଆ / Odia": "ନିଜ ଭାଷାରେ କୁହନ୍ତୁ କିମ୍ବା ଲେଖନ୍ତୁ। କୃଷି ମିତ୍ର ସହଜ ଶବ୍ଦରେ ଉତ୍ତର ଦେବେ।",
    English: "Speak or type in your language. Krishi Mitra answers in simple words.",
  },
  "Explore Eligible Schemes & Deadlines": {
    "मराठी / Marathi": "पात्र योजना आणि अंतिम मुदती शोधा",
    "हिन्दी / Hindi": "पात्र योजनाओं और समय सीमा की जाँच करें",
    "ଓଡ଼ିଆ / Odia": "ଯୋଗ୍ୟ ଯୋଜନା ଏବଂ ସମୟସୀମା ଖୋଜନ୍ତୁ",
    English: "Explore Eligible Schemes & Deadlines",
  },
  "Eligible for PM-KISAN, PMFBY Crop Insurance & Drip Subsidies tailored for your land size.": {
    "मराठी / Marathi": "तुमच्या जमिनीच्या आकारानुसार पीएम-किसान, पीएमएफबीवाय पीक विमा आणि ठिबक सिंचन अनुदानासाठी पात्र.",
    "हिन्दी / Hindi": "आपकी भूमि के आकार के अनुसार पीएम-किसान, पीएमएफबीवाई फसल बीमा और ड्रिप सब्सिडी के लिए पात्र.",
    "ଓଡ଼ିଆ / Odia": "ଆପଣଙ୍କ ଜମିର ଆକାର ଅନୁଯାୟୀ ପ୍ରଧାନମନ୍ତ୍ରୀ କିଷାନ, ପ୍ରଧାନମନ୍ତ୍ରୀ ଫସଲ ବୀମା ଯୋଜନା ଏବଂ ବୁନ୍ଦା ଜଳସେଚନ ସହାୟତା ପାଇଁ ଯୋଗ୍ୟ।",
    English: "Eligible for PM-KISAN, PMFBY Crop Insurance & Drip Subsidies tailored for your land size.",
  },
  "Wait a few days": {
    "मराठी / Marathi": "काही दिवस थांबा",
    "हिन्दी / Hindi": "कुछ दिन रुकें",
    "ଓଡ଼ିଆ / Odia": "କିଛି ଦିନ ଅପେକ୍ଷା କରନ୍ତୁ",
    English: "Wait a few days",
  },
  "Sell now": {
    "मराठी / Marathi": "आता विक्री करा",
    "हिन्दी / Hindi": "अभी बेचें",
    "ଓଡ଼ିଆ / Odia": "ଏବେ ବିକ୍ରି କରନ୍ତୁ",
    English: "Sell now",
  },

  "What This Means for Your Farm": {
    "मराठी / Marathi": "तुमच्या शेतासाठी याचा अर्थ काय आहे",
    "हिन्दी / Hindi": "आपके खेत के लिए इसका क्या अर्थ है",
    "ଓଡ଼ିଆ / Odia": "ମୋର ଚାଷ ଜମି ପାଇଁ ଏହାର ଅର୍ଥ କଣ",
    English: "What This Means for Your Farm",
  },
  "Live weather to action": {
    "मराठी / Marathi": "हवामान ते कृती",
    "हिन्दी / Hindi": "मौसम से कार्रवाई तक",
    "ଓଡ଼ିଆ / Odia": "ପାଣିପାଗ ଅନୁଯାୟୀ କାର୍ଯ୍ୟାନୁଷ୍ଠାନ",
    English: "Live weather to action",
  },
  "now": {
    "मराठी / Marathi": "आता",
    "हिन्दी / Hindi": "अभी",
    "ଓଡ଼ିଆ / Odia": "ବର୍ତ୍ତମାନ",
    English: "now",
  },
  "rain chance": {
    "मराठी / Marathi": "पावसाची शक्यता",
    "हिन्दी / Hindi": "बारिश की संभावना",
    "ଓଡ଼ିଆ / Odia": "ବର୍ଷା ସମ୍ଭାବନା",
    English: "rain chance",
  },
  "humidity": {
    "मराठी / Marathi": "आर्द्रता",
    "हिन्दी / Hindi": "नमी",
    "ଓଡ଼ିଆ / Odia": "ଆଦ୍ରତା",
    English: "humidity",
  },
  "winds": {
    "मराठी / Marathi": "वारा",
    "हिन्दी / Hindi": "हवाएं",
    "ଓଡ଼ିଆ / Odia": "ପବନର ବେଗ",
    English: "winds",
  },
  "Field Actions for Next 24-48 Hours": {
    "मराठी / Marathi": "पुढील २४-४८ तासांसाठी शेतातील कृती",
    "हिन्दी / Hindi": "अगले 24-48 घंटों के लिए कृषि कार्य",
    "ଓଡ଼ିଆ / Odia": "ଆସନ୍ତା ୨୪-୪୮ ଘଣ୍ଟା ପାଇଁ କୃଷି କାର୍ଯ୍ୟାନୁଷ୍ଠାନ",
    English: "Field Actions for Next 24-48 Hours",
  },
  "Calculated dynamically from rain probability and wind speeds.": {
    "मराठी / Marathi": "पावसाची शक्यता आणि वाऱ्याच्या वेगावरून मोजले जाते.",
    "हिन्दी / Hindi": "बारिश की संभावना और हवा की गति से आंका गया.",
    "ଓଡ଼ିଆ / Odia": "ବର୍ଷା ସମ୍ଭାବନା ଏବଂ ପବନର ବେଗ ଉପରେ ଆଧାରିତ।",
    English: "Calculated dynamically from rain probability and wind speeds.",
  },
  "Best Activity Windows": {
    "मराठी / Marathi": "कृतीसाठी सर्वोत्तम वेळ",
    "हिन्दी / Hindi": "कृषि कार्यों के लिए सर्वोत्तम समय",
    "ଓଡ଼ିଆ / Odia": "ସର୍ବୋତ୍ତମ କୃଷି କାର୍ଯ୍ୟ ସମୟ",
    English: "Best Activity Windows",
  },
  "Optimal times for spraying, irrigation, and field work.": {
    "मराठी / Marathi": "फवारणी, जलसिंचन आणि शेतातील कामासाठी योग्य वेळ.",
    "हिन्दी / Hindi": "छिड़काव, सिंचाई और कृषि कार्यों के लिए अनुकूल समय.",
    "ଓଡ଼ିଆ / Odia": "ଔଷଧ ସିଞ୍ଚନ, ଜଳସେଚନ ଏବଂ କୃଷି କାର୍ଯ୍ୟ ପାଇଁ ସଠିକ୍ ସମୟ।",
    English: "Optimal times for spraying, irrigation, and field work.",
  },
  "Chemical Spraying": {
    "मराठी / Marathi": "रासायनिक फवारणी",
    "हिन्दी / Hindi": "रासायनिक छिड़काव",
    "ଓଡ଼ିଆ / Odia": "ଔଷଧ/କୀଟନାଶକ ସିଞ୍ଚନ",
    English: "Chemical Spraying",
  },
  "Irrigation": {
    "मराठी / Marathi": "जलसिंचन",
    "हिन्दी / Hindi": "सिंचाई",
    "ଓଡ଼ିଆ / Odia": "ଜଳସେଚନ",
    English: "Irrigation",
  },
  "Fertilizer Top-dressing": {
    "मराठी / Marathi": "खत व्यवस्थापन",
    "हिन्दी / Hindi": "उर्वरक प्रयोग",
    "ଓଡ଼ିଆ / Odia": "ସାର ପ୍ରୟୋଗ",
    English: "Fertilizer Top-dressing",
  },
  "Harvest & Crop Drying": {
    "मराठी / Marathi": "काढणी आणि पीक सुकवणे",
    "हिन्दी / Hindi": "कटाई और फसल सुखाना",
    "ଓଡ଼ିଆ / Odia": "ଫସଲ ଅମଳ ଏବଂ ଶୁଖାଇବା",
    English: "Harvest & Crop Drying",
  },
  "Avoid (Rain risk)": {
    "मराठी / Marathi": "टाळा (पावसाचा धोका)",
    "हिन्दी / Hindi": "बचें (बारिश का खतरा)",
    "ଓଡ଼ିଆ / Odia": "ବନ୍ଦ ରଖନ୍ତୁ (ବର୍ଷା ସମ୍ଭାବନା)",
    English: "Avoid (Rain risk)",
  },
  "Pause for 24-48 hrs": {
    "मराठी / Marathi": "२४-४८ तास थांबा",
    "हिन्दी / Hindi": "24-48 घंटे रोकें",
    "ଓଡ଼ିଆ / Odia": "୨୪-୪୮ ଘଣ୍ଟା ପର୍ଯ୍ୟନ୍ତ ବନ୍ଦ ରଖନ୍ତୁ",
    English: "Pause for 24-48 hrs",
  },
  "Rain will provide moisture": {
    "मराठी / Marathi": "पावसामुळे ओलावा मिळेल",
    "हिन्दी / Hindi": "बारिश से नमी मिल जाएगी",
    "ଓଡ଼ିଆ / Odia": "ବର୍ଷା ଦ୍ୱାରା ଆଦ୍ରତା ମିଳିଯିବ",
    English: "Rain will provide moisture",
  },
  "Maintain root moisture": {
    "मराठी / Marathi": "मुळांजवळ ओलावा ठेवा",
    "हिन्दी / Hindi": "जड़ों में नमी बनाए रखें",
    "ଓଡ଼ିଆ / Odia": "ଚେର ନିକଟରେ ଆଦ୍ରତା ରଖନ୍ତୁ",
    English: "Maintain root moisture",
  },
  "Rain washes off chemicals": {
    "मराठी / Marathi": "पावसामुळे औषध धुऊन जाते",
    "हिन्दी / Hindi": "बारिश से दवा धूल जाएगी",
    "ଓଡ଼ିଆ / Odia": "ବର୍ଷା ଦ୍ୱାରା କୀଟନାଶକ ଧୋଇଯିବ",
    English: "Rain washes off chemicals",
  },
  "Low wind & safe temp": {
    "मराठी / Marathi": "कमी वारा आणि सुरक्षित तापमान",
    "हिन्दी / Hindi": "कम हवा और सुरक्षित तापमान",
    "ଓଡ଼ିଆ / Odia": "କମ୍ ପବନ ଏବଂ ସୁରକ୍ଷିତ ତାପମାତ୍ରା",
    English: "Low wind & safe temp",
  },
  "Heavy rain causes nutrient leaching": {
    "मराठी / Marathi": "मुसळधार पावसामुळे खते वाहून जातात",
    "हिन्दी / Hindi": "भारी बारिश से पोषक तत्व बह जाते हैं",
    "ଓଡ଼ିଆ / Odia": "ପ୍ରବଳ ବର୍ଷା ହେତୁ ସାର ନଷ୍ଟ ହୋଇଥାଏ",
    English: "Heavy rain causes nutrient leaching",
  },
  "Prevent fungal mould on grains": {
    "मराठी / Marathi": "धान्याला बुरशी लागण्यापासून वाचवा",
    "हिन्दी / Hindi": "अनाज को फफूंद से बचाएं",
    "ଓଡ଼ିଆ / Odia": "ଶସ୍ୟକୁ କବକ କିମ୍ବା ମାଟିଆ ରୋଗରୁ ରକ୍ଷା କରନ୍ତୁ",
    English: "Prevent fungal mould on grains",
  },
  "Next 5 Days Outlook": {
    "मराठी / Marathi": "पुढील ५ दिवसांचा अंदाज",
    "हिन्दी / Hindi": "अगले 5 दिनों का दृष्टिकोण",
    "ଓଡ଼ିଆ / Odia": "ଆସନ୍ତା ୫ ଦିନର ପାଣିପାଗ",
    English: "Next 5 Days Outlook",
  },
  "Updated in real-time": {
    "मराठी / Marathi": "रिअल-टाइम अपडेट",
    "हिन्दी / Hindi": "वास्तविक समय अपडेट",
    "ଓଡ଼ିଆ / Odia": "ତାଜା ସୂଚନା ସହ",
    English: "Updated in real-time",
  },
  "Today": {
    "मराठी / Marathi": "आज",
    "हिन्दी / Hindi": "आज",
    "ଓଡ଼ିଆ / Odia": "ଆଜି",
    English: "Today",
  },
  "Tomorrow": {
    "मराठी / Marathi": "उद्या",
    "हिन्दी / Hindi": "कल",
    "ଓଡ଼ିଆ / Odia": "ଆସନ୍ତାକାଲି",
    English: "Tomorrow",
  },
  "Good": {
    "मराठी / Marathi": "उत्तम",
    "हिन्दी / Hindi": "उत्कृष्ट",
    "ଓଡ଼ିଆ / Odia": "ଉତ୍ତମ",
    English: "Good",
  },
  "Wait": {
    "मराठी / Marathi": "थांबा",
    "हिन्दी / Hindi": "प्रतीक्षा करें",
    "ଓଡ଼ିଆ / Odia": "ଅପେକ୍ଷା କରନ୍ତୁ",
    English: "Wait",
  },
  "Avoid": {
    "मराठी / Marathi": "टाळा",
    "हिन्दी / Hindi": "टालें",
    "ଓଡ଼ିଆ / Odia": "ବନ୍ଦ ରଖନ୍ତୁ",
    English: "Avoid",
  },
  "Temperature": {
    "मराठी / Marathi": "तापमान",
    "हिन्दी / Hindi": "तापमान",
    "ଓଡ଼ିଆ / Odia": "ତାପମାତ୍ରା",
    English: "Temperature",
  },
  "Humidity": {
    "मराठी / Marathi": "आर्द्रता",
    "हिन्दी / Hindi": "नमी",
    "ଓଡ଼ିଆ / Odia": "ଆଦ୍ରତା",
    English: "Humidity",
  },
  "Diagnosis": {
    "मराठी / Marathi": "रोग निदान",
    "हिन्दी / Hindi": "रोग पहचान",
    "ଓଡ଼ିଆ / Odia": "ରୋଗ ନିରୂପଣ",
    English: "Diagnosis",
  },
  "Recommended actions": {
    "मराठी / Marathi": "शिफारस केलेल्या कृती",
    "हिन्दी / Hindi": "अनुशंसित कार्य",
    "ଓଡ଼ିଆ / Odia": "ପରାମର୍ଶିତ ପଦକ୍ଷେପ",
    English: "Recommended actions",
  },

  "Ordered by what matters most": {
    "मराठी / Marathi": "प्राधान्यक्रमानुसार महत्त्वाच्या गोष्टी",
    "हिन्दी / Hindi": "प्राथमिकता के आधार पर सबसे महत्वपूर्ण कार्य",
    "ଓଡ଼ିଆ / Odia": "ଆପଣଙ୍କ ପାଇଁ ସବୁଠାରୁ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ କାର୍ଯ୍ୟ",
    English: "Ordered by what matters most",
  },
  "Morning": {
    "मराठी / Marathi": "सकाळ",
    "हिन्दी / Hindi": "सुबह",
    "ଓଡ଼ିଆ / Odia": "ସକାଳ",
    English: "Morning",
  },
  "Afternoon": {
    "मराठी / Marathi": "दुपार",
    "हिन्दी / Hindi": "दोपहर",
    "ଓଡ଼ିଆ / Odia": "ମଧ୍ୟାହ୍ନ",
    English: "Afternoon",
  },
  "Evening": {
    "मराठी / Marathi": "संध्याकाळ",
    "हिन्दी / Hindi": "शाम",
    "ଓଡ଼ିଆ / Odia": "ସନ୍ଧ୍ୟା",
    English: "Evening",
  },
  "🌾 Walk the paddy field and check for yellow leaf tips": {
    "मराठी / Marathi": "🌾 भात शेतात फिरा आणि पानांची पिवळी टोके तपासा",
    "हिन्दी / Hindi": "🌾 धान के खेत में घूमें और पत्तियों के पीले सिरों की जाँच करें",
    "ଓଡ଼ିଆ / Odia": "🌾 ଧାନ ଜମିରେ ବୁଲି ପତ୍ରର ଅଗ୍ରଭାଗ ହଳଦିଆ ପଡ଼ିବା ଯାଞ୍ଚ କରନ୍ତୁ",
    English: "🌾 Walk the paddy field and check for yellow leaf tips",
  },
  "💧 Check soil moisture near the north bund": {
    "मराठी / Marathi": "💧 उत्तर बांधाजवळील जमिनीतील ओलावा तपासा",
    "हिन्दी / Hindi": "💧 उत्तरी मेड़ के पास मिट्टी की नमी की जाँच करें",
    "ଓଡ଼ିଆ / Odia": "💧 ଉତ୍ତର ଆଡ଼ି ନିକଟରେ ମାଟିର ଆଦ୍ରତା ଯାଞ୍ଚ କରନ୍ତୁ",
    English: "💧 Check soil moisture near the north bund",
  },
  "🚫 Avoid spraying — wind and heat are high": {
    "मराठी / Marathi": "🚫 फवारणी टाळा — वारा आणि उष्णता जास्त आहे",
    "हिन्दी / Hindi": "🚫 छिड़काव से बचें — हवा की गति और गर्मी अधिक है",
    "ଓଡ଼ିଆ / Odia": "🚫 ଔଷଧ ସିଞ୍ଚନ ବନ୍ଦ ରଖନ୍ତୁ — ପବନ ଏବଂ ଗରମ ଅଧିକ ଅଛି",
    English: "🚫 Avoid spraying — wind and heat are high",
  },
  "📞 Call the agriculture officer about seed subsidy": {
    "मराठी / Marathi": "📞 बियाणे अनुदानाबाबत कृषी अधिकाऱ्याला कॉल करा",
    "हिन्दी / Hindi": "📞 बीज अनुदान के संबंध में कृषि अधिकारी को कॉल करें",
    "ଓଡ଼ିଆ / Odia": "📞 ବିହନ ସହାୟତା/ସବସିଡି ବିଷୟରେ କୃଷି ଅଧିକାରୀଙ୍କୁ କଲ୍ କରନ୍ତୁ",
    English: "📞 Call the agriculture officer about seed subsidy",
  },
  "🌧️ Cover harvested sugarcane before night rain": {
    "मराठी / Marathi": "🌧️ रात्रीच्या पावसापूर्वी काढणी केलेला ऊस झाकून ठेवा",
    "हिन्दी / Hindi": "🌧️ रात की बारिश से पहले कटी हुई गन्ने की फसल को ढक दें",
    "ଓଡ଼ିଆ / Odia": "🌧️ ରାତି ବର୍ଷା ପୂର୍ବରୁ ଅମଳ ହୋଇଥିବା ଆଖୁକୁ ଘୋଡ଼ାଇ ଦିଅନ୍ତୁ",
    English: "🌧️ Cover harvested sugarcane before night rain",
  },
  "🔌 Switch off the pump by 7 PM": {
    "मराठी / Marathi": "🔌 संध्याकाळी ७ वाजेपर्यंत पंप बंद करा",
    "हिन्दी / Hindi": "🔌 शाम 7 बजे तक पंप बंद कर दें",
    "ଓଡ଼ିଆ / Odia": "🔌 ସନ୍ଧ୍ୟା ୭:୦୦ ସୁଦ୍ଧା ମୋଟର/ପମ୍ପ ବନ୍ଦ କରନ୍ତୁ",
    English: "🔌 Switch off the pump by 7 PM",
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

export function getLanguageCode(language?: string): string {
  if (!language) return "en-IN";
  switch (language) {
    case "मराठी / Marathi":
      return "mr-IN";
    case "हिन्दी / Hindi":
      return "hi-IN";
    case "ਪੰਜਾਬੀ / Punjabi":
      return "pa-IN";
    case "తెలుగు / Telugu":
      return "te-IN";
    case "தமிழ் / Tamil":
      return "ta-IN";
    case "ଓଡ଼ିଆ / Odia":
      return "or-IN";
    default:
      return "en-IN";
  }
}

export function translateDynamicSentence(text: string, language?: string): string {
  if (!language || language === "English") return text;

  // Clean trailing spaces/dots
  const trimmed = text.trim();

  // Check direct translations first
  const direct = translate(trimmed, language);
  if (direct !== trimmed) return direct;

  // 1. Stage: XXX · Location: YYY
  const stageMatch = trimmed.match(/Stage:\s*(.*?)\s*·\s*Location:\s*(.*)/i);
  if (stageMatch) {
    const stage = translate(stageMatch[1].trim(), language);
    const location = stageMatch[2].trim();
    if (language === "ଓଡ଼ିଆ / Odia") {
      return `ଅବସ୍ଥା: ${stage} · ସ୍ଥାନ: ${location}`;
    } else if (language === "मराठी / Marathi") {
      return `अवस्था: ${stage} · ठिकाण: ${location}`;
    } else if (language === "हिन्दी / Hindi") {
      return `चरण: ${stage} · स्थान: ${location}`;
    } else if (language === "ਪੰਜਾਬੀ / Punjabi") {
      return `ਪੜਾਅ: ${stage} · ਸਥਾਨ: ${location}`;
    } else if (language === "తెలుగు / Telugu") {
      return `దశ: ${stage} · స్థానం: ${location}`;
    } else if (language === "தமிழ் / Tamil") {
      return `நிலைமை: ${stage} · இடம்: ${location}`;
    }
  }

  // 2. Rain expected in {Location} tomorrow ({Chance}% chance).
  const rainProbMatch = trimmed.match(/Rain expected in\s+(.*?)\s+tomorrow\s*\((\d+)%\s+chance\)\.?/i);
  if (rainProbMatch) {
    const location = rainProbMatch[1];
    const chance = rainProbMatch[2];
    if (language === "ଓଡ଼ିଆ / Odia") {
      return `${location} ରେ ଆସନ୍ତାକାଲି ବର୍ଷା ସମ୍ଭାବନା (${chance}% ସମ୍ଭାବନା)।`;
    } else if (language === "मराठी / Marathi") {
      return `${location} मध्ये उद्या पावसाची शक्यता (${chance}% शक्यता).`;
    } else if (language === "हिन्दी / Hindi") {
      return `${location} में कल बारिश की संभावना (${chance}% संभावना).`;
    } else if (language === "ਪੰਜਾਬੀ / Punjabi") {
      return `${location} ਵਿੱਚ ਕੱਲ੍ਹ ਮੀਂਹ ਦੀ ਸੰਭਾਵਨਾ (${chance}% ਸੰਭਾਵਨਾ).`;
    } else if (language === "తెలుగు / Telugu") {
      return `${location} లో రేపు వర్షం సూచన (${chance}% అవకాశం).`;
    } else if (language === "தமிழ் / Tamil") {
      return `${location} இல் நாளை மழை எதிர்பார்க்கப்படுகிறது (${chance}% வாய்ப்பு).`;
    }
  }

  // 3. Rain forecast update for {Location}.
  const rainUpdateMatch = trimmed.match(/Rain forecast update for\s+(.*)\.?/i);
  if (rainUpdateMatch) {
    const location = rainUpdateMatch[1].replace(/\.$/, "");
    if (language === "ଓଡ଼ିଆ / Odia") {
      return `${location} ପାଇଁ ବର୍ଷା ପୂର୍ବାନୁମାନ ସୂଚନା।`;
    } else if (language === "मराठी / Marathi") {
      return `${location} साठी पावसाचा अंदाज अपडेट.`;
    } else if (language === "हिन्दी / Hindi") {
      return `${location} के लिए वर्षा पूर्वानुमान अपडेट।`;
    } else if (language === "ਪੰਜਾਬੀ / Punjabi") {
      return `${location} ਲਈ ਮੀਂਹ ਦੀ ਭਵਿੱਖਬਾਣੀ ਅੱਪਡੇਟ।`;
    } else if (language === "తెలుగు / Telugu") {
      return `${location} కోసం వర్ష సూచన నవీకరణ.`;
    } else if (language === "தமிழ் / Tamil") {
      return `${location} க்கான மழை முன்னறிவிப்பு புதுப்பிப்பு.`;
    }
  }

  // 4. Heavy rain expected in {Location} — Delay pesticide spraying
  const heavyRainMatch = trimmed.match(/Heavy rain expected in\s+(.*?)\s+—\s+Delay pesticide spraying/i);
  if (heavyRainMatch) {
    const location = heavyRainMatch[1];
    if (language === "ଓଡ଼ିଆ / Odia") {
      return `${location} ରେ ପ୍ରବଳ ବର୍ଷା ସମ୍ଭାବନା — କୀଟନାଶକ ସିଞ୍ଚନ ସ୍ଥଗିତ ରଖନ୍ତୁ`;
    } else if (language === "मराठी / Marathi") {
      return `${location} मध्ये मुसळधार पावसाची शक्यता — कीटकनाशक फवारणी पुढे ढकला`;
    } else if (language === "हिन्दी / Hindi") {
      return `${location} में भारी बारिश की उम्मीद — कीटनाशक छिड़काव टालें`;
    } else if (language === "ਪੰਜਾਬੀ / Punjabi") {
      return `${location} ਵਿੱਚ ਭਾਰੀ ਮੀਂਹ ਦੀ ਉਮੀद — ਕੀਟਨਾਸ਼ਕ ਛਿੜਕਾਅ ਟਾਲੋ`;
    } else if (language === "తెలుగు / Telugu") {
      return `${location} లో భారీ వర్షం సూచన — పురుగుమందుల పిచಿಕారీ వాయిదా వేయండి`;
    } else if (language === "தமிழ் / Tamil") {
      return `${location} இல் பலத்த மழை எதிர்பார்க்கப்படுகிறது — பூச்சிக்கொல்லி தெளிப்பதை ஒத்திவைக்கவும்`;
    }
  }

  // 5. High winds expected in {Location} — Avoid chemical spraying to prevent drift
  const highWindMatch = trimmed.match(/High winds expected in\s+(.*?)\s+—\s+Avoid chemical spraying to prevent drift/i);
  if (highWindMatch) {
    const location = highWindMatch[1];
    if (language === "ଓଡ଼ିଆ / Odia") {
      return `${location} ରେ ପ୍ରବଳ ପବନ ସମ୍ଭାବନା — କେମିକାଲ୍ ସିଞ୍ଚନ କରନ୍ତୁ ନାହିଁ`;
    } else if (language === "मराठी / Marathi") {
      return `${location} मध्ये जोराचा वारा येण्याची शक्यता — फवारणी टाळा`;
    } else if (language === "हिन्दी / Hindi") {
      return `${location} में तेज हवाओं की उम्मीद — बहाव रोकने के लिए छिड़काव से बचें`;
    }
  }

  // 6. Favorable weather in {Location}: Ideal window for spraying (6 AM – 10 AM)
  const favorableMatch = trimmed.match(/Favorable weather in\s+(.*?)\s*:\s*Ideal window for spraying\s*\(6 AM\s*–\s*10 AM\)/i);
  if (favorableMatch) {
    const location = favorableMatch[1];
    if (language === "ଓଡ଼ିଆ / Odia") {
      return `${location} ରେ ଅନୁକୂଳ ପାଣିପାଗ: ଔଷଧ ସିଞ୍ଚନ ପାଇଁ ସଠିକ୍ ସମୟ (ସକାଳ ୬ ରୁ ୧୦)`;
    } else if (language === "मराठी / Marathi") {
      return `${location} मध्ये अनुकूल हवामान: फवारणीसाठी योग्य वेळ (सकाळी ६ ते १०)`;
    } else if (language === "हिन्दी / Hindi") {
      return `${location} में अनुकूल मौसम: छिड़काव के लिए आदर्श समय (सुबह 6 से 10)`;
    }
  }

  // 7. Prices for {crop} in {district} are steady with strong market arrival demand.
  const marketMatch = trimmed.match(/Prices for\s+(.*?)\s+in\s+(.*?)\s+are steady with strong market arrival demand\.?/i);
  if (marketMatch) {
    const crop = translate(marketMatch[1], language);
    const dist = marketMatch[2];
    if (language === "ଓଡ଼ିଆ / Odia") {
      return `${dist} ମଣ୍ଡିରେ ${crop} ର ଚାହିଦା ଅନୁଯାୟୀ ମୂଲ୍ୟ ସ୍ଥିର ରହିଛି।`;
    } else if (language === "मराठी / Marathi") {
      return `${dist} मध्ये ${crop} चे दर मजबूत मागणीमुळे स्थिर आहेत.`;
    } else if (language === "हिन्दी / Hindi") {
      return `${dist} में ${crop} की कीमतें मजबूत मांग के कारण स्थिर हैं।`;
    }
  }

  // 8. {price} / quintal
  const quintalMatch = trimmed.match(/(₹[\d,]+)\s*\/\s*quintal/i);
  if (quintalMatch) {
    const priceVal = quintalMatch[1];
    if (language === "ଓଡ଼ିଆ / Odia") {
      return `${priceVal} / କ୍ୱିଣ୍ଟାଲ`;
    } else if (language === "मराठी / Marathi") {
      return `${priceVal} / क्विंटल`;
    } else if (language === "हिन्दी / Hindi") {
      return `${priceVal} / क्विंटल`;
    }
  }

  // 9. {percent} this week (e.g. +3.4% this week)
  const percentMatch = trimmed.match(/([+-]?\d+\.?\d*%)\s+this\s+week/i);
  if (percentMatch) {
    const percent = percentMatch[1];
    if (language === "ଓଡ଼ିଆ / Odia") {
      return `ଏହି ସପ୍ତାହରେ ${percent}`;
    } else if (language === "मराठी / Marathi") {
      return `या आठवड्यात ${percent}`;
    } else if (language === "हिन्दी / Hindi") {
      return `इस सप्ताह ${percent}`;
    }
  }

  return translate(trimmed, language);
}

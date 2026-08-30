import re

i18n_path = r"c:\HACKATHON\Fasal-Mitra\prism-paint-lab\src\lib\i18n.ts"

with open(i18n_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Define the new translation dictionary blocks to add
new_blocks = """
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
"""

# Let's find the closing }; of the translations object
# The translations object starts with: export const translations: Record<string, Record<string, string>> = {
# It ends right before export function translate(key: string, language?: string): string {
pattern = r'(\n\};)\s*\n\s*/\*\*\s*\n\s*\* Translates a given'
match = re.search(pattern, content)
if match:
    closing_brace = match.group(1)
    # Insert new_blocks right before closing brace of translations object
    replaced = content.replace(closing_brace, new_blocks + closing_brace, 1)
    with open(i18n_path, 'w', encoding='utf-8') as f:
        f.write(replaced)
    print("Static translations successfully appended!")
else:
    print("Could not locate translations object closure!")

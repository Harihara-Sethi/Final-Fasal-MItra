import re

i18n_path = r"c:\HACKATHON\Fasal-Mitra\prism-paint-lab\src\lib\i18n.ts"

with open(i18n_path, 'r', encoding='utf-8') as f:
    content = f.read()

new_blocks = """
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
"""

# Find closing brace of translations
pattern = r'(\n\};)\s*\n\s*/\*\*\s*\n\s*\* Translates a given'
match = re.search(pattern, content)
if match:
    closing_brace = match.group(1)
    replaced = content.replace(closing_brace, new_blocks + closing_brace, 1)
    with open(i18n_path, 'w', encoding='utf-8') as f:
        f.write(replaced)
    print("Static today.tsx translations successfully appended!")
else:
    print("Could not locate translations object closure!")

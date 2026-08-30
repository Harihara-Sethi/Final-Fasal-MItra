import re

i18n_path = r"c:\HACKATHON\Fasal-Mitra\prism-paint-lab\src\lib\i18n.ts"

with open(i18n_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Define the new translation blocks to add
new_blocks = """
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
"""

# Let's find the closing }; of the translations object
pattern = r'(\n\};)\s*\n\s*/\*\*\s*\n\s*\* Translates a given'
match = re.search(pattern, content)
if match:
    closing_brace = match.group(1)
    replaced = content.replace(closing_brace, new_blocks + closing_brace, 1)
    with open(i18n_path, 'w', encoding='utf-8') as f:
        f.write(replaced)
    print("Static translations successfully appended!")
else:
    print("Could not locate translations object closure!")

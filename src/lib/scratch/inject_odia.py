import re
import os

i18n_path = r"c:\HACKATHON\Fasal-Mitra\prism-paint-lab\src\lib\i18n.ts"

with open(i18n_path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update SupportedLanguage type
content = content.replace(
    '  | "தமிழ் / Tamil"\n  | "English";',
    '  | "தமிழ் / Tamil"\n  | "ଓଡ଼ିଆ / Odia"\n  | "English";'
)

# 2. Odia Translations Map
odia_translations = {
    "Home": "ମୁଖ୍ୟ ପୃଷ୍ଠା",
    "Today's Plan": "ଆଜିର ଯୋଜନା",
    "My Farm": "ମୋର ଚାଷ ଜମି",
    "Weather": "ପାଣିପାଗ",
    "Crop Health": "ଫସଲର ସ୍ୱାସ୍ଥ୍ୟ",
    "Market": "ମଣ୍ଡି ଦର",
    "Farm Stability": "ଚାଷ ସଂକଟ ସ୍ତର",
    "Farm Distress Level": "ଚାଷ ସଂକଟ ସ୍ତਰ",
    "Krishi Mitra": "କୃଷି ମିତ୍ର ସହାୟକ",
    "Help Me Now": "ତୁରନ୍ତ ସହାୟତା ପାଆନ୍ତୁ",
    "Local Support": "ସ୍ଥାନୀୟ ସହାୟତା",
    "Notifications": "ସୂଚନାବଳୀ",
    "Profile": "ପ୍ରୋଫାଇଲ୍",
    "Today on Your Farm": "ଆଜି ଆପଣଙ୍କ ଚାଷ ଜମିରେ",
    "Namaskar": "ନମସ୍କାର",
    "Your Next Best Action": "ଆପଣଙ୍କର ପରବର୍ତ୍ତї ସର୍ବୋତ୍ତମ ପଦକ୍ଷେପ",
    "Tomorrow's Farm Advice": "ଆସନ୍ତାକାଲିର କୃଷି ପରାମର୍ଶ",
    "Crop Status": "ଫସଲର ସ୍ଥିତି",
    "Market Update": "ତାଜା ମଣ୍ଡି ଖବର",
    "Ask Your Farm Assistant": "ଆପଣଙ୍କ କୃଷି ସହାୟକଙ୍କୁ ପଚାରନ୍ତୁ",
    "Language": "ଭାଷା",
    "Land Size": "ଜମିର ଆକାର",
    "Phone Number": "ଫୋନ୍ ନମ୍ବର",
    "Primary Crops": "ପ୍ରମୁଖ ଫସଲ",
    "Crop Stage": "ଫସଲର ଅବସ୍ଥା",
    "Accessibility settings": "ସୁଲଭତା ସେଟିଂସ",
    "Why this recommendation?": "ଏହି ପରାମର୍ଶ କାହିଁକି?",
    "Hide explanation": "ବିବରଣୀ ଲୁଚାନ୍ତୁ",
    "Listen to Advice": "🎙️ ପରାମର୍ଶ ଶୁଣନ୍ତୁ",
    "Stop Audio": "⏹️ ଅଡିଓ ବନ୍ଦ କରନ୍ତୁ",
    "View Weather Plan": "ପାଣିପାଗ ଯୋଜନା ଦେଖନ୍ତୁ",
    "Open My Farm": "ମୋର ଚାଷ ଜମି ଖୋଲନ୍ତୁ",
    "Should I Sell Now?": "ମୁଁ ଆଜି ବିକ୍ରି କରିବି କି?",
    "Edit Profile Details": "ପ୍ରୋଫାଇଲ୍ ସଂଶୋଧନ କରନ୍ତୁ",
    "Cancel Editing": "ସଂଶୋଧନ ରଦ୍ଦ କରନ୍ତୁ",
    "From information to action": "ସୂଚନାରୁ କାର୍ଯ୍ୟାନୁଷ୍ଠାନ",
    "Your Farm. Your Language.": "ଆପଣଙ୍କ ଚାଷ, ଆପଣଙ୍କ ଭାଷା।",
    "The Right Decision": "ସଠିକ୍ ନିର୍ଣ୍ଣୟ",
    "at the Right Time.": "ସଠିକ୍ ସମୟରେ।",
    "Fasal Mitra combines crop intelligence, weather insights, market trends and early-risk detection to help farmers take the right action before problems become losses.": "ଫସଲ ମିତ୍ର ଫସଲ ସୂଚନା, ପାଣିପାଗ ପୂର୍ବାନୁମାନ, ବଜାର ଚଳନ ଏବଂ ପ୍ରାରମ୍ଭିକ ବିପଦ ଚିହ୍ନଟକୁ ଏକତ୍ର କରି ଚାଷୀମାନଙ୍କୁ କ୍ଷତି ହେବା ପୂର୍ବରୁ ସଠିକ୍ ପଦକ୍ଷେପ ନେବାରେ ସାହାଯ୍ୟ କରେ।",
    "Continue as Farmer": "ଚାଷୀ ଭାବରେ ଆଗକୁ ବଢନ୍ତୁ",
    "Continue as Agriculture Officer": "କୃଷି ଅଧିକାରୀ ଭାବରେ ଆଗକୁ ବଢନ୍ତୁ",
    "🎙️ Voice support · 🌐 Regional languages · 📶 Works on low network": "🎙️ ସ୍ୱର ସହାୟତା · 🌐 ଆଞ୍ଚଳିକ ଭାଷା · 📶 ଦୁର୍ବଳ ନେଟୱର୍କରେ ମଧ୍ୟ କାର୍ଯ୍ୟକ୍ଷମ",
    "Three pillars": "ତିନୋଟି ମୁଖ୍ୟ ସ୍ତମ୍ଭ",
    "Smart Advice": "ସ୍ମାର୍ଟ ପରାମର୍ଶ",
    "Personalized recommendations built from your crop, stage, soil and weather — not generic tips.": "ଆପଣଙ୍କ ଫସଲ, ଅବସ୍ଥା, ମାଟି ଏବଂ ପାଣିପାଗ ଉପରେ ଆଧାରିତ ବ୍ୟକ୍ତିଗତ ପରାମର୍ଶ - କୌଣସି ସାଧାରଣ ଟିପ୍ସ ନୁହେଁ।",
    "Early Warning": "ପ୍ରାରମ୍ଭିକ ସୂଚନା",
    "Detect pest, weather and price risks early, while there is still time to prevent the loss.": "କ୍ଷତି ହେବା ପୂର୍ବରୁ ରୋଗପୋକ, ପାଣିପାଗ ଏବଂ ମୂଲ୍ୟର ବିପଦକୁ ଶୀଘ୍ର ଚିହ୍ନଟ କରନ୍ତୁ।",
    "Timely Support": "ସଠିକ୍ ସମୟରେ ସହାୟତା",
    "Connect farmers to officers, schemes and help centres the moment distress signals appear.": "ସଂକଟର ସୂଚନା ମିଳିବା ମାତ୍ରେ ଚାଷୀମାନଙ୍କୁ କର୍ମଚାରୀ, ଯୋଜନା ଏବଂ ସହାୟତା କେନ୍ଦ୍ର ସହିତ ସଂଯୋଗ କରନ୍ତୁ।",
    "Advise. Alert. Support.": "ପରାମର୍ଶ। ସତର୍କତା। ସହାୟତା।",
    "How it works": "ଏହା କિପରି କାମ କରେ",
    "Four simple steps, then Fasal Mitra keeps watching your farm for you.": "ଚାରୋଟି ସହଜ ପଦକ୍ଷେପ, ତା'ପରେ ଫସଲ ମିତ୍ର ଆପଣଙ୍କ ପାଇଁ ଚାଷ ଜମିର ଯତ୍ନ ନେବ।",
    "Tell us about your farm": "ଆମକୁ ଆପଣଙ୍କ ଚାଷ ଜମି ବିଷୟରେ କୁହନ୍ତୁ",
    "We understand your crop and conditions": "ଆମେ ଆପଣଙ୍କ ଫସଲ ଏବଂ ସ୍ଥିତିକୁ ବୁଝୁ",
    "Receive personalized advice": "ବ୍ୟକ୍ତିଗତ ପରାମର୍ଶ ପାଆନ୍ତୁ",
    "Get early warnings before problems become severe": "ସମସ୍ୟା ଗୁରୁତର ହେବା ପୂର୍ବରୁ ପ୍ରାରମ୍ଭିକ ସତର୍କତା ସୂଚନା ପାଆନ୍ତୁ",
    "From Warning to Prevention · Prototype experience": "ସତର୍କତାରୁ ନିରାକରଣ · ପ୍ରୋଟୋଟାଇପ୍ ଅନୁଭବ"
}

# 3. Inject Odia key-value into translations map
for key, odia_val in odia_translations.items():
    # We find the translation object for this key.
    # Pattern: match key: { followed by translation lines, up to the closing },
    # and insert the Odia line before the English line.
    escaped_key = re.escape(key)
    pattern = rf'("{escaped_key}"|{escaped_key}):\s*\{{[^}}]*?English:\s*".*?"[^}}]*?\}}'
    match = re.search(pattern, content, re.DOTALL)
    if match:
        obj_text = match.group(0)
        # Check if already injected
        if '"ଓଡ଼ିଆ / Odia"' not in obj_text:
            # Insert right before English line
            english_pattern = r'(English:\s*".*?")'
            replaced_obj_text = re.sub(
                english_pattern,
                rf'"ଓଡ଼ିଆ / Odia": "{odia_val}",\n    \1',
                obj_text
            )
            content = content.replace(obj_text, replaced_obj_text)

with open(i18n_path, 'w', encoding='utf-8') as f:
    f.write(content)

print("Odia translation injection completed successfully!")

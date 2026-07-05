/* ============================================================
   TRANSLATION + AWARENESS SECTION
============================================================ */

const awarenessPoints = [
  "Diabetes rates in your region are influenced by changing lifestyle patterns.",
  "High intake of rice, sweets, and processed foods increases sugar levels.",
  "Reduced physical activity is a major factor contributing to diabetes.",
  "Stress and irregular sleep cycles weaken insulin response.",
  "Family history also increases the chances of developing diabetes.",
  "Consumption of oily and fried foods affects body sugar control.",
  "Urban pollution and heat stress are linked to higher risk.",
  "Lack of regular medical checkups delays early detection.",
  "Overweight and obesity create insulin resistance.",
  "Low awareness about healthy habits increases risk.",
  "Not drinking enough water affects blood sugar stability.",
  "Diabetes affects eyesight, kidneys, nerves, and heart.",
  "Avoid smoking and alcohol as they raise sugar levels.",
  "Daily walking for 30 minutes reduces diabetes risk.",
  "Include vegetables, fruits, and whole grains in your diet.",
  "Reduce salt, sugar, and junk food consumption.",
  "Keep track of blood sugar using regular testing.",
  "Maintain correct weight using healthy routines.",
  "Manage stress with yoga, meditation, and sleep.",
  "Consult a doctor if you notice unusual tiredness or thirst."
];

const langHeaders = {
  en: "Health awareness & prevention (English)",
  hi: "स्वास्थ्य जागरूकता और रोकथाम (हिन्दी)",
  te: "ఆరోగ్య అవగాహన మరియు నివారణ (తెలుగు)",
  ta: "ஆரோக்கிய விழிப்புணர்வு மற்றும் தடுப்பு (தமிழ்)",
  kn: "ಆರೋಗ್ಯ ಜಾಗೃತಿ ಮತ್ತು ತಡೆಯುವಿಕೆ (ಕನ್ನಡ)",
  ml: "ആരോഗ്യ ബോധവത്കരണം & പ്രതിവിധി (മലയാളം)",
  bn: "স্বাস্থ্য সচেতনতা ও প্রতিরোধ (বাংলা)",
  gu: "આરોગ્ય જાગૃતિ અને રક્ષા (ગુજરાતી)",
  mr: "आरोग्य जागरूकता आणि प्रतिबंध (मराठी)",
  pa: "ਸਿਹਤ ਜਾਗਰੂਕਤਾ ਅਤੇ ਰੋਕਥਾਮ (ਪੰਜਾਬੀ)",
  ur: "صحت آگاہی اور احتیاط (اردو)",
  or: "ସ୍ୱାସ୍ଥ୍ୟ ସଚେତନତା ଏବଂ ପ୍ରତିରୋଧ (ଓଡ଼ିଆ)",
  sa: "स्वास्थ्य-जागरूकता च प्रतिरोधः (संस्कृत)",
};

const stateReasons = {
  "Kerala": "High rice consumption, low physical activity, and hereditary patterns.",
  "Tamil Nadu": "Fast food habits and urban lifestyle increase diabetes cases.",
  "Karnataka": "IT work culture, long sitting hours, and stress create risk.",
  "Maharashtra": "Processed foods and busy metro lifestyle affect health.",
  "Andhra Pradesh": "Oil-rich foods and low exercise rates contribute.",
  "Telangana": "Urbanisation and dietary patterns create high prevalence.",
  "Punjab": "Dairy-heavy diet and obesity increase risk.",
  "Gujarat": "Sugary snacks and sedentary lifestyle raise diabetes.",
  "West Bengal": "Rice-heavy diet and stress increase cases.",
  "Uttar Pradesh": "Low awareness and irregular lifestyle patterns.",
  "Bihar": "High carb diet and low checkup rates.",
  "DEFAULT": "Lifestyle, diet, and lack of awareness contribute to diabetes."
};

const headerTranslations = {
  en: "Why diabetes is affecting your state:",
  hi: "आपके राज्य में मधुमेह क्यों प्रभावी है:",
  te: "మీ రాష్ట్రంలో మధుమేహం ఎందుకు ప్రభావితం చేస్తున్నది:",
  ta: "உங்கள் மாநிலத்தில் சர்க்கரையிளா ஏன் பாதிக்கிறது:",
  kn: "ನಿಮ್ಮ ರಾಜ್ಯದಲ್ಲಿ ಡಯಾಬಿಟೀಸ್ ಏಕೆ ಹೆಚ್ಚು ವ್ಯಾಪಿಸಿದೆ:",
  ml: "നിങ്ങളുടെ സംസ്ഥാനത്ത് പ്രമേഹം എന്തുകൊണ്ടാണ് ബാധിക്കുന്നത്:",
  bn: "আপনার রাজ্যে ডায়াবেটিস কেন প্রভাব ফেলছে:",
  gu: "તમારા રાજ્યમાં ડાયેબિટીસ કેમ અસર કરે છે:",
  mr: "तुमच्या राज्यात मधुमेह का प्रभाव पाडतो:",
  pa: "ਤੁਹਾਡੇ ਰਾਜ ਵਿੱਚ ਸ਼ੂਗਰ ਕਿਉਂ ਪ੍ਰਭਾਵੀ ਹੈ:",
  ur: "آپ کے صوبے میں ذیابیطس کیوں اثرانداز ہو رہی ہے:",
  or: "ଆପଣଙ୍କର ରାଜ୍ୟରେ ଡାଇବେଟିସ କାହିଁକି ପ୍ରଭାବିତ କରୁଛି:",
  sa: "कस्मिन् राज्ये मधुमेहः कस्यर्थम् प्रभावति:"
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildAwarenessHTML() {
  let html = "<ol>";
  awarenessPoints.forEach(p => {
    html += `<li>${escapeHtml(p)}</li>`;
  });
  html += "</ol>";
  return html;
}

function updateAwarenessText() {
  const lang = document.getElementById("languageSelect")?.value || "en";
  const awarenessDiv = document.getElementById("awarenessText");
  if (!awarenessDiv) return;

  const state = localStorage.getItem("selectedState") || "Unknown";

  const title = langHeaders[lang];
  const header = headerTranslations[lang];
  const reason = stateReasons[state] || stateReasons["DEFAULT"];

  awarenessDiv.innerHTML =
    `<h3>${title}</h3>
     <p><strong>${header}</strong> ${reason}</p>
     ${buildAwarenessHTML()}`;
}

window.updateAwarenessText = updateAwarenessText;

/* ============================================================
   STATE → DISTRICT → DASHBOARD NAVIGATION
============================================================ */

window.onload = function () {
  if (document.getElementById("stateSelect")) loadStates();
  if (document.getElementById("districtSelect")) loadDistricts();
  if (document.getElementById("districtName")) loadDashboard();
};

/* ============================== */
/* LOAD STATES (INDEX PAGE) */
/* ============================== */

function loadStates() {
  const stateSelect = document.getElementById("stateSelect");
  stateSelect.innerHTML = "<option value=''>-- Select State --</option>";

  Object.keys(stateDistricts).forEach(state => {
    const opt = document.createElement("option");
    opt.value = state;
    opt.textContent = state;
    stateSelect.appendChild(opt);
  });
}

function goToDistricts() {
  const state = document.getElementById("stateSelect").value;
  if (!state) return alert("Please select a state!");

  localStorage.setItem("selectedState", state);
  window.location.href = "districts.html";
}

/* ============================== */
/* LOAD DISTRICTS */
/* ============================== */

function loadDistricts() {
  const state = localStorage.getItem("selectedState");
  const distSelect = document.getElementById("districtSelect");

  document.getElementById("stateName").innerText = state;

  distSelect.innerHTML = "<option value=''>-- Select District --</option>";

  stateDistricts[state].forEach(dist => {
    const opt = document.createElement("option");
    opt.value = dist;
    opt.textContent = dist;
    distSelect.appendChild(opt);
  });
}

function goToDashboard() {
  const dist = document.getElementById("districtSelect").value;
  if (!dist) return alert("Please select a district!");

  localStorage.setItem("selectedDistrict", dist);
  window.location.href = "dashboard.html";
}

/* ============================== */
/* DASHBOARD */
/* ============================== */

function loadDashboard() {
  const dist = localStorage.getItem("selectedDistrict");
  const distData = diabetesData[dist];

  document.getElementById("districtName").innerText = dist;

  const dataBody = document.getElementById("dataBody");
  dataBody.innerHTML = "";

  let totalCases = 0;
  let highestAgeGroup = "";
  let highestPrev = 0;

  Object.keys(distData).forEach(age => {
    const row = document.createElement("tr");

    const prev = parseFloat(distData[age].prevalence);
    const cases = distData[age].cases;
    const daily = Math.floor(cases / 30);
    const monthly = Math.floor(cases / 12);

    totalCases += cases;

    if (prev > highestPrev) {
      highestPrev = prev;
      highestAgeGroup = age;
    }

    row.innerHTML = `
      <td>${age}</td>
      <td>${prev}%</td>
      <td>${cases}</td>
      <td>${daily}</td>
      <td>${monthly}</td>
    `;

    dataBody.appendChild(row);
  });

  document.getElementById("totalCasesMetric").innerText = totalCases;
  document.getElementById("avgPrevalenceMetric").innerText = (highestPrev).toFixed(1) + "%";
  document.getElementById("highAgeGroupMetric").innerText = highestAgeGroup;

  /* ================= CHART ================= */

  new Chart(document.getElementById("ageGroupChart"), {
    type: "bar",
    data: {
      labels: Object.keys(distData),
      datasets: [{
        label: "Prevalence (%)",
        data: Object.values(distData).map(d => d.prevalence),
        borderWidth: 2
      }]
    }
  });

  updateAwarenessText();
}

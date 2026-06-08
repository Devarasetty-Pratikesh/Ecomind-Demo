// EcoMind AI State Management and Application Logic
document.addEventListener("DOMContentLoaded", () => {
  // --- STATE ---
  const state = {
    ecoScore: 68,
    totalCarbonSaved: 42.5, // in kg CO2
    streak: 5,
    lastLoggedDate: "2026-06-07",
    language: "en",
    liteMode: false,
    activeTab: "dashboard",
    currentSlide: 0,
    logs: [
      { id: 1, type: "travel", detail: "5 mile bus commute", impact: -1.5, date: "Today, 10:15 AM", points: 25 },
      { id: 2, type: "diet", detail: "Vegan lunch meal", impact: -2.1, date: "Today, 1:30 PM", points: 35 },
      { id: 3, type: "energy", detail: "Turned off standby devices", impact: -0.4, date: "Yesterday", points: 15 },
      { id: 4, type: "water", detail: "5 minute short shower", impact: -0.8, date: "Yesterday", points: 20 }
    ],
    chatHistory: [
      { sender: "ai", text: "Hello! I am EcoMind, your AI Sustainability Coach. Ask me how to improve your EcoScore or describe your daily actions to log them. You can type or click the microphone to speak!", timestamp: "Just now" }
    ],
    badges: [
      { id: "commute_hero", name: "Commute Hero", icon: "🚲", desc: "Log 3 public transit or bike trips", unlocked: true },
      { id: "water_saver", name: "Water Saver", icon: "💧", desc: "Keep shower time under 5 minutes", unlocked: true },
      { id: "zero_waste", name: "Zero Waste Padawan", icon: "♻️", desc: "Scan a receipt with 0g plastic", unlocked: false },
      { id: "green_diet", name: "Green Foodie", icon: "🥗", desc: "Log 5 consecutive plant-based meals", unlocked: false },
      { id: "energy_ninja", name: "Energy Ninja", icon: "🔌", desc: "Sync smart plug and cut standby waste", unlocked: false }
    ],
    challenges: [
      { id: 1, title: "Sunnyvale Carbon Cut", desc: "Save 10kg CO2 in transport this week.", progress: 65, goal: 100, reward: "100 pts", completed: false },
      { id: 2, title: "Plastics Cleanup Challenge", desc: "Log 3 receipts with zero single-use plastic packaging.", progress: 1, goal: 3, reward: "250 pts", completed: false }
    ],
    leaderboard: [
      { rank: 1, name: "Arjun Mehta", score: 92, avatar: "🟢" },
      { rank: 2, name: "Priya Sharma", score: 88, avatar: "🟣" },
      { rank: 3, name: "You", score: 68, avatar: "🔥", isUser: true },
      { rank: 4, name: "David K.", score: 65, avatar: "🔵" },
      { rank: 5, name: "Sarah Lin", score: 59, avatar: "🟡" }
    ],
    slides: [
      {
        title: "EcoMind AI",
        subtitle: "Making Sustainability Personal, Intelligent, and Actionable.",
        bullets: [
          "An AI-powered companion transforming everyday choices into environmental impact.",
          "Stark Tech Team: Pratikesh Devarasetty",
          "Focus: Bridging the gap between sustainability awareness and actual everyday action."
        ],
        icon: "🧠🌱"
      },
      {
        title: "The Problem: Awareness Gap",
        subtitle: "78% of people want to live sustainably but do not know where to start.",
        bullets: [
          "Daily habits generate ~4.5 tonnes CO2 per person annually.",
          "Carbon footprint tracking is historically complex, fragmented, and lacks personalization.",
          "Without immediate visual feedback, users lack motivation to build green habits."
        ],
        icon: "⚠️📉"
      },
      {
        title: "The Climate Tech Market",
        subtitle: "A massive, expanding financial and environmental opportunity.",
        bullets: [
          "Climate Tech Market: Projected to hit $46.7B in 2026, growing at a 24.6% CAGR.",
          "Long-term: Projected $421B market by 2036.",
          "Key Segment: Carbon footprint management is the fastest-growing sector."
        ],
        icon: "📊📈"
      },
      {
        title: "Target Users & Demographics",
        subtitle: "Designing for diverse segments with customized needs.",
        bullets: [
          "Students (18-24): High eco-concern, tight budget, first-time living alone.",
          "Professionals (25-45): Busy schedule, commute-heavy, high consumption.",
          "Families: Multi-member household, energy tracking, waste management complexity.",
          "Eco-Communities: Seeking collective actions and neighborhood impact."
        ],
        icon: "👥🎯"
      },
      {
        title: "Solution Overview",
        subtitle: "EcoMind AI -- Your AI Sustainability Coach",
        bullets: [
          "Electricity: Smart meter API sync & simplified manual logging.",
          "Water: Utility sync and showers/gardening pattern analysis.",
          "Travel: Real-time GPS/commute categorization, flights, and vehicle tracking.",
          "Waste & Diet: Receipt scan scanning to detect packaging plastic and meal carbon footprint."
        ],
        icon: "💡☘️"
      },
      {
        title: "Core User Value Proposition",
        subtitle: "One single dashboard for all sustainability tracking.",
        bullets: [
          "Clear insights: Real-time EcoScore (0-100) and emissions analysis.",
          "AI-driven advice: Contextual nudges based on habits and routine.",
          "Gamification: Streaks, unlockable badges, and rewards.",
          "Social impact: Community leaderboards and neighborhood carbon cut challenges."
        ],
        icon: "🛡️🌟"
      },
      {
        title: "User Journey: 7 Steps",
        subtitle: "A seamless pipeline to cultivate lasting green habits.",
        bullets: [
          "1. Sign Up: Quick 2-min profile mapping lifestyle.",
          "2. Input Data: Easy manual logs, utility syncs, or receipt scans.",
          "3. EcoScore: AI engine evaluates baseline score (0-100).",
          "4. Identify Issues: Color-coded breakdown highlights main carbon leaks.",
          "5. Get Recommendations: Personalized, context-aware suggestions.",
          "6. Take Action: Complete green habits and check off items.",
          "7. Track Progress: Watch EcoScore improve and unlock community badges."
        ],
        icon: "🗺️🚀"
      },
      {
        title: "AI Engine Architecture",
        subtitle: "Deep learning driving behavioral changes.",
        bullets: [
          "Carbon Analyzer: Evaluates real-time emissions from 50+ data points.",
          "Collaborative Nudges: Connects user habits to ideal recommendations.",
          "Prediction Engine: Forecasts future carbon footprints based on historic trends.",
          "Adaptive ML: Nudges at optimal intervention moments for habit formation.",
          "Community Analytics: Processes anonymized region data for local competitions."
        ],
        icon: "🤖⚙️"
      },
      {
        title: "Accessibility & Inclusivity",
        subtitle: "Designed for everyone, everywhere.",
        bullets: [
          "Multi-lingual: UI supports 15+ languages including Hindi, Tamil, Bengali, Marathi.",
          "Voice Logging: Speech-to-text logging for hands-free operations.",
          "Lite Mode: Reduced CSS/animations, 2G/3G optimized, offline log buffering.",
          "Universal Design: WCAG 2.1 AA compliant, screen reader friendly, high-contrast."
        ],
        icon: "🌍♿"
      },
      {
        title: "Impact & Real-world Benefits",
        subtitle: "Quantifiable change for people, communities, and planet.",
        bullets: [
          "Individual: Reduce personal carbon footprint by 25%; save 15% on utility bills.",
          "Community: Collaborative goals, local school challenges, neighborly leaderboards.",
          "Society: Accelerate net-zero targets and raise general climate literacy.",
          "Organizations: Employee green engagement metrics for ESG compliance reporting."
        ],
        icon: "🌳🎖️"
      },
      {
        title: "Future Product Roadmap",
        subtitle: "Phased growth toward a green ecosystem.",
        bullets: [
          "Phase 1 (Now): AI-powered personal tracking and coach.",
          "Phase 2 (Q3 2026): Smart Home sync (Nest, Philips Hue, smart plugs).",
          "Phase 3 (Q1 2027): IoT water flow sensors and appliance monitors.",
          "Phase 4 (Q3 2027): City-level networks and school district green challenges.",
          "Phase 5 (2028): Green Citizen Score -- government-recognized credential."
        ],
        icon: "🛣️📅"
      },
      {
        title: "Appendix -- Key Screen Wireframes",
        subtitle: "Optimized user interfaces for maximum engagement.",
        bullets: [
          "Dashboard: Prominent EcoScore, weekly trends, quick action buttons.",
          "EcoScore Details: Multi-category breakdown (Energy, Transport, Diet, Water).",
          "AI Coach: Floating assistant chat UI with instant suggestions.",
          "Community Arena: Streak display, badge cabinet, leaderboards."
        ],
        icon: "📱✏️"
      },
      {
        title: "Appendix -- System Architecture",
        subtitle: "Robust and secure backend flow.",
        bullets: [
          "Frontend: Cross-platform React Native + Web app shell.",
          "AI Layer: TensorFlow recommendations, local LLM NLP interfaces.",
          "Carbon Calculator: Integrates with EPA / GHG Protocol databases.",
          "Data Storage: PostgreSQL (relational logs), TimescaleDB (trends), PgVector (user profiles)."
        ],
        icon: "🏗️🌐"
      },
      {
        title: "Appendix -- Process Flow",
        subtitle: "How EcoMind AI translates inputs to action.",
        bullets: [
          "User Input (Manual / Voice / Receipts / Smart Plugs)",
          "-> Data Processing (Pattern recognition, Anomaly checks)",
          "-> Analysis (Emissions calculation via EPA standards)",
          "-> Action Nudges (Contextual suggestions matching user habits)",
          "-> Feedback Loop (Increased EcoScore, badge unlocks, leaderboards)."
        ],
        icon: "🔄📈"
      },
      {
        title: "Appendix -- Competitive Advantage",
        subtitle: "How EcoMind AI beats standard static calculators.",
        bullets: [
          "Interactive Nudges: Dynamic recommendations vs. boring generic tips.",
          "Behavioral Gamification: Focuses on habit loops, streaks, and local challenges.",
          "Predictive AI: Identifies future footprint trends before they happen.",
          "Advanced Entrances: Voice input + instant receipt parsing for easy logging."
        ],
        icon: "🏆⚡"
      },
      {
        title: "Appendix -- Market Scale",
        subtitle: "Substantial Total Addressable Market (TAM).",
        bullets: [
          "TAM: $12.5B global addressable market by 2028.",
          "SAM: $3.2B AI-powered climate coach segment.",
          "SOM: $15M Target Year 1 capturing urban eco-conscious professionals.",
          "Growth: 29.9% CAGR in India's emerging environmental sectors."
        ],
        icon: "💰📊"
      },
      {
        title: "EcoMind AI Summary",
        subtitle: "Join the revolution in personal green living.",
        bullets: [
          "EcoMind AI makes sustainability personal, intelligent, and actionable.",
          "Developed by Stark Tech - Stark Team.",
          "Let's turn ecological intent into concrete daily habits!"
        ],
        icon: "✨🤝"
      }
    ]
  };

  // --- TRANSLATIONS ---
  const translations = {
    en: {
      appName: "EcoMind AI",
      tagline: "Your AI Sustainability Coach",
      tabDashboard: "Dashboard",
      tabLog: "Log Activity",
      tabCoach: "AI Coach",
      tabAnalytics: "Analytics",
      tabCommunity: "Community",
      tabPitch: "Pitch Deck",
      ecoScoreTitle: "Your EcoScore",
      carbonSavedTitle: "Carbon Saved",
      streakTitle: "Green Streak",
      recentLogs: "Recent Green Logs",
      recommendations: "AI Recommended Actions",
      quickActions: "Quick Log Actions",
      lowBandwidth: "Low-Bandwidth Mode",
      utilitySyncBtn: "Sync Smart Meter",
      receiptScanTitle: "AI Receipt Plastic Scanner",
      uploadReceipt: "Upload Receipt Image",
      selectSample: "Select Sample Receipt",
      scanBtn: "Scan & Analyze",
      micInstruction: "Click mic to speak to EcoMind",
      chatPlaceholder: "Tell EcoMind what you did today...",
      leaderboardTitle: "Eco Leaderboard",
      challengesTitle: "Community Challenges",
      badgesTitle: "Unlocked Badges",
      difficulty: "Difficulty",
      impact: "Impact",
      acceptAction: "Accept Action",
      completed: "Completed!"
    },
    hi: {
      appName: "इकोमाइंड एआई",
      tagline: "आपका एआई स्थिरता कोच",
      tabDashboard: "डैशबोर्ड",
      tabLog: "गतिविधि दर्ज करें",
      tabCoach: "एआई कोच",
      tabAnalytics: "विश्लेषण",
      tabCommunity: "समुदाय",
      tabPitch: "पिच डेक",
      ecoScoreTitle: "आपका इको स्कोर",
      carbonSavedTitle: "बचाया गया कार्बन",
      streakTitle: "ग्रीन सिलसिला",
      recentLogs: "हालिया ग्रीन लॉग्स",
      recommendations: "एआई अनुशंसित गतिविधियाँ",
      quickActions: "त्वरित लॉग क्रियाएं",
      lowBandwidth: "कम बैंडविड्थ मोड",
      utilitySyncBtn: "स्मार्ट मीटर सिंक करें",
      receiptScanTitle: "एआई रसीद प्लास्टिक स्कैनर",
      uploadReceipt: "रसीद की फोटो अपलोड करें",
      selectSample: "नमूना रसीद चुनें",
      scanBtn: "स्कैन और विश्लेषण",
      micInstruction: "इकोमाइंड से बात करने के लिए माइक दबाएं",
      chatPlaceholder: "इकोमाइंड को बताएं कि आज आपने क्या पर्यावरण-अनुकूल काम किया...",
      leaderboardTitle: "इको लीडरबोर्ड",
      challengesTitle: "सामुदायिक चुनौतियां",
      badgesTitle: "अनलॉक किए गए बैज",
      difficulty: "कठिनाई",
      impact: "प्रभाव",
      acceptAction: "स्वीकार करें",
      completed: "पूर्ण हुआ!"
    },
    ta: {
      appName: "ஈகோமைண்ட் ஏஐ",
      tagline: "உங்கள் ஏஐ சுற்றுச்சூழல் பயிற்சியாளர்",
      tabDashboard: "டேஷ்போர்டு",
      tabLog: "பதிவு செய்க",
      tabCoach: "ஏஐ கோச்",
      tabAnalytics: "பகுப்பாய்வு",
      tabCommunity: "சமூகம்",
      tabPitch: "பிட்ச் டெக்",
      ecoScoreTitle: "ஈகோ ஸ்கோர்",
      carbonSavedTitle: "சேமிக்கப்பட்ட கார்பன்",
      streakTitle: "தொடர் நாட்கள்",
      recentLogs: "சமீபத்திய பசுமைப் பதிவுகள்",
      recommendations: "ஏஐ பரிந்துரைகள்",
      quickActions: "விரைவுப் பதிவுகள்",
      lowBandwidth: "குறைந்த இணைய வேகம்",
      utilitySyncBtn: "ஸ்மார்ட் மீட்டரை இணை",
      receiptScanTitle: "ஏஐ ரசீது ஸ்கேனர்",
      uploadReceipt: "ரசீது படத்தை பதிவேற்றுக",
      selectSample: "மாதிரி ரசீதைத் தேர்வு செய்க",
      scanBtn: "ஸ்கேன் & பகுப்பாய்வு",
      micInstruction: "பேச மைக் பொத்தானை அழுத்தவும்",
      chatPlaceholder: "இன்று நீங்கள் செய்த பசுமை செயலை சொல்லுங்கள்...",
      leaderboardTitle: "மதிப்பீட்டுப் பட்டியல்",
      challengesTitle: "சமூக சவால்கள்",
      badgesTitle: "வென்ற பதக்கங்கள்",
      difficulty: "சிரமம்",
      impact: "தாக்கம்",
      acceptAction: "ஏற்றுக்கொள்",
      completed: "முடிந்தது!"
    },
    bn: {
      appName: "ইকোমাইন্ড এআই",
      tagline: "আপনার এআই সাসটেইনেবিলিটি কোচ",
      tabDashboard: "ড্যাশবোর্ড",
      tabLog: "লগ অ্যাক্টিভিটি",
      tabCoach: "এআই কোচ",
      tabAnalytics: "বিশ্লেষণ",
      tabCommunity: "সম্প্রদায়",
      tabPitch: "পিচ ডেক",
      ecoScoreTitle: "ইকো স্কোর",
      carbonSavedTitle: "সংরক্ষিত কার্বন",
      streakTitle: "টানা দিন",
      recentLogs: "সাম্প্রতিক গ্রীন লগ",
      recommendations: "এআই প্রস্তাবিত কাজ",
      quickActions: "কুইক লগ অ্যাকশন",
      lowBandwidth: "লো-ব্যান্ডউইথ মোড",
      utilitySyncBtn: "স্মার্ট মিটার সিঙ্ক করুন",
      receiptScanTitle: "এআই রসিদ প্লাস্টিক স্ক্যানার",
      uploadReceipt: "রসিদ আপলোড করুন",
      selectSample: "নমুনা রসিদ নির্বাচন করুন",
      scanBtn: "স্ক্যান এবং বিশ্লেষণ",
      micInstruction: "কথা বলতে মাইক ক্লিক করুন",
      chatPlaceholder: "আজকে আপনার পরিবেশবান্ধব কাজের কথা বলুন...",
      leaderboardTitle: "লিডারবোর্ড",
      challengesTitle: "কমিউনিটি চ্যালেঞ্জ",
      badgesTitle: "অর্জিত ব্যাজ সমূহ",
      difficulty: "কঠিনতা",
      impact: "প্রভাব",
      acceptAction: "গ্রহণ করুন",
      completed: "সম্পন্ন!"
    },
    mr: {
      appName: "इकोमाइंड एआय",
      tagline: "तुमचा एआय स्थिरता कोच",
      tabDashboard: "डॅशबोर्ड",
      tabLog: "नोंदणी करा",
      tabCoach: "एआय कोच",
      tabAnalytics: "विश्लेषण",
      tabCommunity: "समुदाय",
      tabPitch: "पिच डेक",
      ecoScoreTitle: "इको स्कोअर",
      carbonSavedTitle: "वाचलेला कार्बन",
      streakTitle: "दिवसांची मालिका",
      recentLogs: "नुकतेच केलेले ग्रीन लॉग",
      recommendations: "एआय शिफारसी",
      quickActions: "त्वरित नोंदणी",
      lowBandwidth: "कमी बँडविड्थ मोड",
      utilitySyncBtn: "स्मार्ट मीटर सिंक करा",
      receiptScanTitle: "एआय पावती प्लास्टिक स्कॅनर",
      uploadReceipt: "पावतीचा फोटो अपलोड करा",
      selectSample: "नमुना पावती निवडा",
      scanBtn: "स्कॅन आणि विश्लेषण",
      micInstruction: "बोलण्यासाठी माईकवर क्लिक करा",
      chatPlaceholder: "आज तुम्ही केलेले ग्रीन कार्य सांगा...",
      leaderboardTitle: "लीडरबोर्ड",
      challengesTitle: "सामुदायिक आव्हाने",
      badgesTitle: "मिळालेले बॅजेस",
      difficulty: "काठिण्य पातळी",
      impact: "परिणाम",
      acceptAction: "स्वीकार करा",
      completed: "पूर्ण झाले!"
    }
  };

  // Recommendations Data
  const recommendationsData = [
    { id: "rec1", category: "travel", action: "Commute via bicycle or walk", impact: "Saves 2.4 kg CO2/trip", diff: "Easy", difficultyVal: "Easy", impactVal: 2.4, points: 30 },
    { id: "rec2", category: "energy", action: "Unplug idle appliances (standby)", impact: "Saves 0.5 kg CO2/day", diff: "Easy", difficultyVal: "Easy", impactVal: 0.5, points: 15 },
    { id: "rec3", category: "diet", action: "Opt for a fully plant-based dinner", impact: "Saves 3.1 kg CO2/meal", diff: "Medium", difficultyVal: "Medium", impactVal: 3.1, points: 40 },
    { id: "rec4", category: "water", action: "Reduce shower time to 4 minutes", impact: "Saves 1.2 kg CO2/shower", diff: "Easy", difficultyVal: "Easy", impactVal: 1.2, points: 20 },
    { id: "rec5", category: "waste", action: "Avoid all single-use plastics today", impact: "Saves 0.8 kg CO2/day", diff: "Hard", difficultyVal: "Hard", impactVal: 0.8, points: 35 }
  ];

  // --- ELEMENT REFERENCES ---
  const elements = {
    tabs: document.querySelectorAll(".nav-btn"),
    pages: document.querySelectorAll(".page-view"),
    ecoScoreVal: document.getElementById("eco-score-val"),
    ecoScoreRing: document.getElementById("eco-score-ring-progress"),
    totalCarbonVal: document.getElementById("carbon-saved-val"),
    streakVal: document.getElementById("streak-val"),
    logList: document.getElementById("log-list"),
    chatInput: document.getElementById("chat-input"),
    sendChatBtn: document.getElementById("send-chat"),
    chatHistoryDiv: document.getElementById("chat-history"),
    micBtn: document.getElementById("voice-btn"),
    receiptSelect: document.getElementById("receipt-select"),
    receiptRawText: document.getElementById("receipt-raw-text"),
    scanBtn: document.getElementById("scan-btn"),
    scanProgress: document.getElementById("scan-progress"),
    scanResults: document.getElementById("scan-results"),
    syncBtn: document.getElementById("sync-meter-btn"),
    syncStatus: document.getElementById("sync-status"),
    langBtns: document.querySelectorAll(".lang-btn"),
    bandwidthToggle: document.getElementById("lite-mode-toggle"),
    slideCard: document.getElementById("slide-card"),
    slideNum: document.getElementById("slide-num"),
    prevSlideBtn: document.getElementById("prev-slide"),
    nextSlideBtn: document.getElementById("next-slide"),
    recommendationsContainer: document.getElementById("recommendations-list"),
    leaderboardContainer: document.getElementById("leaderboard-list"),
    challengesContainer: document.getElementById("challenges-list"),
    badgesContainer: document.getElementById("badges-list"),
    chartCanvas: document.getElementById("analytics-chart"),
    quickLogBtns: document.querySelectorAll(".quick-log-btn")
  };

  // --- AUDIO SYNTHESIS & SPEECH RECOGNITION SETUP ---
  let recognition;
  if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      elements.micBtn.classList.add("voice-recording");
      showNotification("Listening...", "info");
    };

    recognition.onend = () => {
      elements.micBtn.classList.remove("voice-recording");
    };

    recognition.onerror = (event) => {
      elements.micBtn.classList.remove("voice-recording");
      showNotification("Voice recognition error: " + event.error, "error");
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      elements.chatInput.value = transcript;
      handleUserMessage(transcript);
    };
  } else {
    elements.micBtn.style.display = "none"; // Hide voice button if not supported
  }

  // --- CORE UI UPDATE & TRANSLATION ---
  function updateLanguage(lang) {
    state.language = lang;
    document.documentElement.lang = lang;
    
    // Update active state on buttons
    elements.langBtns.forEach(btn => {
      if (btn.dataset.lang === lang) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });

    // Translate statically tagged elements
    document.querySelectorAll("[data-translate]").forEach(elem => {
      const key = elem.getAttribute("data-translate");
      if (translations[lang] && translations[lang][key]) {
        elem.innerText = translations[lang][key];
      }
    });

    // Update placeholders
    if (elements.chatInput) {
      elements.chatInput.placeholder = translations[lang].chatPlaceholder;
    }

    // Retranslate charts/render list dynamically based on new strings
    renderDashboard();
    renderCommunity();
    renderAnalytics();
  }

  function renderDashboard() {
    // Score ring calculation
    // R = 54, Circumference = 2 * PI * 54 = 339.29
    const circumference = 339.29;
    const offset = circumference - (state.ecoScore / 100) * circumference;
    elements.ecoScoreRing.style.strokeDashoffset = offset;

    // Numerical details
    elements.ecoScoreVal.innerText = state.ecoScore;
    elements.totalCarbonVal.innerText = state.totalCarbonSaved.toFixed(1);
    elements.streakVal.innerText = state.streak;

    // Log items list rendering
    elements.logList.innerHTML = "";
    state.logs.forEach(log => {
      const item = document.createElement("div");
      item.className = `log-item border-l-4 border-emerald-500 bg-slate-900/50 p-3 rounded flex justify-between items-center transition duration-200 hover:bg-slate-800/60 ${state.liteMode ? 'lite-element' : ''}`;
      
      let icon = "🌱";
      if (log.type === "travel") icon = "🚲";
      if (log.type === "energy") icon = "🔌";
      if (log.type === "water") icon = "💧";
      if (log.type === "diet") icon = "🥗";
      if (log.type === "waste") icon = "♻️";

      item.innerHTML = `
        <div class="flex items-center gap-3">
          <span class="text-2xl">${icon}</span>
          <div>
            <p class="font-medium text-slate-100">${log.detail}</p>
            <span class="text-xs text-slate-400">${log.date}</span>
          </div>
        </div>
        <div class="text-right">
          <p class="text-green-400 font-bold">-${Math.abs(log.impact).toFixed(1)} kg CO2</p>
          <span class="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded">+${log.points} pts</span>
        </div>
      `;
      elements.logList.appendChild(item);
    });

    // Recommendations list rendering
    elements.recommendationsContainer.innerHTML = "";
    recommendationsData.forEach(rec => {
      const card = document.createElement("div");
      card.className = "recommendation-card bg-slate-800/40 border border-slate-700/50 rounded-xl p-4 flex flex-col justify-between hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/5 transition duration-300";
      
      let badgeColor = "bg-green-500/20 text-green-400";
      if (rec.diff === "Medium") badgeColor = "bg-amber-500/20 text-amber-400";
      if (rec.diff === "Hard") badgeColor = "bg-rose-500/20 text-rose-400";

      card.innerHTML = `
        <div>
          <div class="flex justify-between items-center mb-2">
            <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">${rec.category}</span>
            <span class="text-xs font-semibold px-2 py-0.5 rounded ${badgeColor}">${translations[state.language].difficulty}: ${rec.diff}</span>
          </div>
          <p class="font-semibold text-slate-100 mb-1">${rec.action}</p>
          <p class="text-sm text-slate-400 mb-4">${rec.impact}</p>
        </div>
        <button class="accept-rec-btn w-full bg-emerald-600 hover:bg-emerald-500 text-white py-2 rounded-lg font-medium transition duration-200" data-id="${rec.id}">
          ${translations[state.language].acceptAction} (+${rec.points} pts)
        </button>
      `;
      elements.recommendationsContainer.appendChild(card);
    });

    // Hook listeners to recommendation buttons
    document.querySelectorAll(".accept-rec-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const id = e.target.getAttribute("data-id");
        completeRecommendation(id);
      });
    });
  }

  function renderCommunity() {
    // Badges rendering
    elements.badgesContainer.innerHTML = "";
    state.badges.forEach(badge => {
      const card = document.createElement("div");
      card.className = `badge-card flex flex-col items-center text-center p-4 rounded-xl border transition duration-300 ${
        badge.unlocked 
          ? "bg-slate-800/60 border-emerald-500/30 text-slate-100" 
          : "bg-slate-900/30 border-slate-800 text-slate-500 grayscale opacity-50"
      }`;
      card.innerHTML = `
        <div class="text-4xl mb-2">${badge.icon}</div>
        <p class="font-bold text-sm mb-1">${badge.name}</p>
        <p class="text-xs text-slate-400">${badge.desc}</p>
        ${badge.unlocked ? '<span class="mt-2 text-[10px] text-emerald-400 font-semibold uppercase tracking-wider">Unlocked</span>' : '<span class="mt-2 text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Locked</span>'}
      `;
      elements.badgesContainer.appendChild(card);
    });

    // Leaderboard rendering
    elements.leaderboardContainer.innerHTML = "";
    state.leaderboard.sort((a,b) => b.score - a.score).forEach((user, index) => {
      // update rank
      user.rank = index + 1;
      const row = document.createElement("div");
      row.className = `flex justify-between items-center p-3 rounded-lg border transition ${
        user.isUser 
          ? "bg-emerald-950/30 border-emerald-500/50" 
          : "bg-slate-900/40 border-slate-800 hover:bg-slate-800/40"
      }`;
      
      let rankBadge = `<span class="font-bold text-slate-400 w-6">${user.rank}</span>`;
      if (user.rank === 1) rankBadge = `<span class="text-lg w-6">🥇</span>`;
      if (user.rank === 2) rankBadge = `<span class="text-lg w-6">🥈</span>`;
      if (user.rank === 3 && !user.isUser) rankBadge = `<span class="text-lg w-6">🥉</span>`;
      if (user.rank === 3 && user.isUser) rankBadge = `<span class="text-lg w-6">🥉🔥</span>`;

      row.innerHTML = `
        <div class="flex items-center gap-3">
          ${rankBadge}
          <span class="text-xl">${user.avatar}</span>
          <span class="font-semibold text-slate-200">${user.name} ${user.isUser ? `(You)` : ""}</span>
        </div>
        <span class="font-bold text-emerald-400 text-lg">${user.score}</span>
      `;
      elements.leaderboardContainer.appendChild(row);
    });

    // Challenges rendering
    elements.challengesContainer.innerHTML = "";
    state.challenges.forEach(chal => {
      const card = document.createElement("div");
      card.className = `bg-slate-800/30 border border-slate-700/50 rounded-xl p-4 flex flex-col justify-between hover:border-emerald-500/40 transition`;
      
      const pct = Math.min((chal.progress / chal.goal) * 100, 100);
      
      card.innerHTML = `
        <div>
          <div class="flex justify-between items-center mb-1">
            <h4 class="font-bold text-slate-100">${chal.title}</h4>
            <span class="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-semibold">${chal.reward}</span>
          </div>
          <p class="text-xs text-slate-400 mb-3">${chal.desc}</p>
        </div>
        <div>
          <div class="flex justify-between items-center text-[10px] text-slate-400 mb-1">
            <span>Progress: ${chal.progress} / ${chal.goal} kg</span>
            <span>${pct.toFixed(0)}%</span>
          </div>
          <div class="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
            <div class="bg-emerald-500 h-full transition-all duration-500" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
      elements.challengesContainer.appendChild(card);
    });
  }

  function renderAnalytics() {
    // Render dynamic SVG chart inside canvas parent wrapper to bypass loading chart.js from cdn in sandbox
    const parent = elements.chartCanvas.parentElement;
    parent.innerHTML = ""; // Clear
    
    // Draw SVG Chart
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 500 240");
    svg.setAttribute("class", "w-full h-full");

    const data = [12.8, 11.2, 9.3, 8.4, 9.1, 7.5, 8.2]; // past 7 days carbon footprint (lower is better!)
    const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const maxVal = 15;
    const points = [];
    
    // Grid lines & labels
    for (let i = 0; i <= 3; i++) {
      const yVal = maxVal - (i * (maxVal / 3));
      const yPos = 20 + i * 60;
      
      // Grid line
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", "40");
      line.setAttribute("y1", yPos);
      line.setAttribute("x2", "480");
      line.setAttribute("y2", yPos);
      line.setAttribute("stroke", "#334155");
      line.setAttribute("stroke-width", "1");
      line.setAttribute("stroke-dasharray", "4 4");
      svg.appendChild(line);

      // Y Label
      const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
      label.setAttribute("x", "10");
      label.setAttribute("y", yPos + 4);
      label.setAttribute("fill", "#94a3b8");
      label.setAttribute("font-size", "10");
      label.textContent = `${yVal.toFixed(1)}kg`;
      svg.appendChild(label);
    }

    // Draw path points
    data.forEach((val, index) => {
      const x = 50 + index * 68;
      const y = 200 - (val / maxVal) * 180;
      points.push(`${x},${y}`);

      // Draw dot
      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      circle.setAttribute("cx", x);
      circle.setAttribute("cy", y);
      circle.setAttribute("r", "5");
      circle.setAttribute("fill", "#10b981");
      circle.setAttribute("stroke", "#0b0f19");
      circle.setAttribute("stroke-width", "2");
      
      // Tooltip/Hover indicator
      const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
      title.textContent = `${labels[index]}: ${val} kg CO2`;
      circle.appendChild(title);
      svg.appendChild(circle);

      // X Label
      const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
      label.setAttribute("x", x);
      label.setAttribute("y", "225");
      label.setAttribute("fill", "#94a3b8");
      label.setAttribute("font-size", "11");
      label.setAttribute("text-anchor", "middle");
      label.textContent = labels[index];
      svg.appendChild(label);
    });

    // Draw lines connecting points
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", `M ${points.join(" L ")}`);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "#10b981");
    path.setAttribute("stroke-width", "3");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    svg.insertBefore(path, svg.firstChild);

    // Gradient fill under the curve
    const areaPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    const fillCoords = `M 50,200 L ${points.join(" L ")} L 458,200 Z`;
    areaPath.setAttribute("d", fillCoords);
    areaPath.setAttribute("fill", "url(#chart-grad)");
    areaPath.setAttribute("opacity", "0.25");
    svg.insertBefore(areaPath, svg.firstChild);

    // Gradient definition
    const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    const linearGrad = document.createElementNS("http://www.w3.org/2000/svg", "linearGradient");
    linearGrad.setAttribute("id", "chart-grad");
    linearGrad.setAttribute("x1", "0%");
    linearGrad.setAttribute("y1", "0%");
    linearGrad.setAttribute("x2", "0%");
    linearGrad.setAttribute("y2", "100%");

    const stop1 = document.createElementNS("http://www.w3.org/2000/svg", "stop");
    stop1.setAttribute("offset", "0%");
    stop1.setAttribute("stop-color", "#10b981");
    
    const stop2 = document.createElementNS("http://www.w3.org/2000/svg", "stop");
    stop2.setAttribute("offset", "100%");
    stop2.setAttribute("stop-color", "#10b981");
    stop2.setAttribute("stop-opacity", "0");

    linearGrad.appendChild(stop1);
    linearGrad.appendChild(stop2);
    defs.appendChild(linearGrad);
    svg.appendChild(defs);

    parent.appendChild(svg);
    // Put back canvas element inside parent for reference/backup
    parent.appendChild(elements.chartCanvas);
    elements.chartCanvas.style.display = "none";
  }

  // --- TAB NAVIGATION ---
  elements.tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const targetTab = tab.getAttribute("data-tab");
      state.activeTab = targetTab;

      // Update Nav Button Active Style
      elements.tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      // Update Page View Active Style
      elements.pages.forEach(page => {
        if (page.id === `${targetTab}-page`) {
          page.classList.add("active");
        } else {
          page.classList.remove("active");
        }
      });

      // Special Tab Actions
      if (targetTab === "dashboard") {
        renderDashboard();
      } else if (targetTab === "community") {
        renderCommunity();
      } else if (targetTab === "analytics") {
        renderAnalytics();
      } else if (targetTab === "pitch") {
        renderSlide();
      }
    });
  });

  // --- ACTION COMPLETION LOGIC ---
  function logActivity(type, detail, carbonImpact, pointsGained) {
    // Carbon impact is usually negative (meaning carbon reduction or savings)
    const newLog = {
      id: Date.now(),
      type,
      detail,
      impact: carbonImpact,
      date: "Just now",
      points: pointsGained
    };

    state.logs.unshift(newLog);
    
    // Recalculate EcoScore (0-100)
    // Savings increase score, carbon emission decreases it.
    // Base formula: increase score proportionally.
    const savingsAbs = Math.abs(carbonImpact);
    let scoreBump = Math.round(savingsAbs * 2);
    if (scoreBump < 1) scoreBump = 1;
    if (carbonImpact > 0) {
      // Carbon penalty (like a bad plastic receipt scan)
      state.ecoScore = Math.max(state.ecoScore - Math.round(carbonImpact * 1.5), 10);
    } else {
      state.ecoScore = Math.min(state.ecoScore + scoreBump, 100);
      state.totalCarbonSaved += savingsAbs;
    }

    // Check Badge progress
    checkBadgeUnlocks();

    // Check Challenges progress
    state.challenges.forEach(chal => {
      if (chal.id === 1 && type === "travel") {
        chal.progress = Math.min(chal.progress + savingsAbs, chal.goal);
        if (chal.progress >= chal.goal && !chal.completed) {
          chal.completed = true;
          state.ecoScore = Math.min(state.ecoScore + 5, 100);
          showNotification("Challenge Completed: Sunnyvale Carbon Cut!", "success");
        }
      }
    });

    // Update Leaderboard score
    const userRow = state.leaderboard.find(u => u.isUser);
    if (userRow) userRow.score = state.ecoScore;

    renderDashboard();
    showNotification(`Logged: ${detail}! Saved ${Math.abs(carbonImpact).toFixed(1)} kg CO2`, "success");
  }

  function completeRecommendation(recId) {
    const rec = recommendationsData.find(r => r.id === recId);
    if (rec) {
      logActivity(rec.category, rec.action, -rec.impactVal, rec.points);
      // Remove recommendation from listed list to simulate acceptance, then add a fresh one.
      const index = recommendationsData.indexOf(rec);
      if (index > -1) {
        recommendationsData.splice(index, 1);
      }
      renderDashboard();
    }
  }

  function checkBadgeUnlocks() {
    // Commute Hero check
    const travelLogs = state.logs.filter(l => l.type === "travel");
    if (travelLogs.length >= 3) {
      const badge = state.badges.find(b => b.id === "commute_hero");
      if (badge && !badge.unlocked) {
        badge.unlocked = true;
        showNotification("New Badge Unlocked: Commute Hero! 🚲", "success");
      }
    }

    // Zero Waste check
    const zeroPlasticLogs = state.logs.filter(l => l.type === "waste" && l.detail.includes("0g plastic"));
    if (zeroPlasticLogs.length >= 1) {
      const badge = state.badges.find(b => b.id === "zero_waste");
      if (badge && !badge.unlocked) {
        badge.unlocked = true;
        showNotification("New Badge Unlocked: Zero Waste Padawan! ♻️", "success");
      }
    }

    // Energy Ninja check
    const energyLogs = state.logs.filter(l => l.type === "energy" && l.detail.includes("Smart meter"));
    if (energyLogs.length >= 2) {
      const badge = state.badges.find(b => b.id === "energy_ninja");
      if (badge && !badge.unlocked) {
        badge.unlocked = true;
        showNotification("New Badge Unlocked: Energy Ninja! 🔌", "success");
      }
    }
  }

  // --- MOCK UTILITY SMART METER SYNC ---
  elements.syncBtn.addEventListener("click", () => {
    elements.syncBtn.disabled = true;
    elements.syncStatus.innerText = "Connecting to utility API...";
    elements.syncStatus.classList.remove("hidden", "text-green-400");
    elements.syncStatus.classList.add("text-slate-400");

    setTimeout(() => {
      elements.syncStatus.innerText = "Analyzing smart meter loads...";
      
      setTimeout(() => {
        elements.syncStatus.innerText = "Sync Complete! Saved 1.8 kg CO2 today.";
        elements.syncStatus.classList.remove("text-slate-400");
        elements.syncStatus.classList.add("text-green-400");
        
        logActivity("energy", "Smart meter optimization sync", -1.8, 40);
        
        // Also unlock energy Ninja progress
        state.logs.push({ id: Date.now()+1, type: "energy", detail: "Smart meter baseline calibrated", impact: -0.2, date: "Just now", points: 10 });
        
        setTimeout(() => {
          elements.syncBtn.disabled = false;
          elements.syncStatus.classList.add("hidden");
        }, 3000);
      }, 1500);
    }, 1500);
  });

  // --- QUICK LOG BUTTONS ---
  elements.quickLogBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const act = btn.getAttribute("data-action");
      if (act === "bike") {
        logActivity("travel", "Rode bicycle to work", -2.5, 30);
      } else if (act === "vegan") {
        logActivity("diet", "Had a plant-based vegan meal", -3.1, 40);
      } else if (act === "shower") {
        logActivity("water", "Kept shower under 5 mins", -1.2, 20);
      } else if (act === "lights") {
        logActivity("energy", "Switched off unused lightbulbs", -0.4, 15);
      }
    });
  });

  // --- CHAT & VOICE NLP ENGINE ---
  function appendChatMessage(sender, text) {
    const msg = document.createElement("div");
    msg.className = `flex ${sender === "user" ? "justify-end" : "justify-start"}`;
    
    const bubble = document.createElement("div");
    bubble.className = `max-w-[80%] rounded-2xl px-4 py-3 shadow-md ${
      sender === "user" 
        ? "bg-emerald-600 text-white rounded-br-none" 
        : "bg-slate-800 text-slate-100 border border-slate-700/60 rounded-bl-none"
    }`;
    bubble.innerText = text;
    
    msg.appendChild(bubble);
    elements.chatHistoryDiv.appendChild(msg);
    elements.chatHistoryDiv.scrollTop = elements.chatHistoryDiv.scrollHeight;

    state.chatHistory.push({ sender, text, timestamp: "Just now" });
  }

  function handleUserMessage(text) {
    if (text.trim() === "") return;
    
    appendChatMessage("user", text);
    elements.chatInput.value = "";

    // Show AI typing placeholder
    const typing = document.createElement("div");
    typing.className = "flex justify-start typing-indicator";
    typing.innerHTML = `<div class="bg-slate-800 text-slate-400 rounded-2xl px-4 py-2 border border-slate-700/60 text-xs italic">EcoMind is thinking...</div>`;
    elements.chatHistoryDiv.appendChild(typing);
    elements.chatHistoryDiv.scrollTop = elements.chatHistoryDiv.scrollHeight;

    setTimeout(() => {
      // Remove typing
      elements.chatHistoryDiv.removeChild(typing);

      // Parse message
      const reply = parseNLPCommand(text);
      appendChatMessage("ai", reply.response);
      
      // If it parsed an activity, log it
      if (reply.activity) {
        logActivity(reply.activity.type, reply.activity.detail, reply.activity.impact, reply.activity.points);
      }

      // Voice read back response if enabled
      if (state.language === "en" && "speechSynthesis" in window) {
        const synth = window.speechSynthesis;
        const utterance = new SpeechSynthesisUtterance(reply.response);
        utterance.rate = 1.0;
        synth.speak(utterance);
      }
    }, 1200);
  }

  function parseNLPCommand(text) {
    const query = text.toLowerCase();
    
    // Check for transit logs
    if (query.includes("drove") || query.includes("drive") || query.includes("car")) {
      const milesMatch = query.match(/\d+/);
      const miles = milesMatch ? parseInt(milesMatch[0]) : 5;
      const footprint = miles * 0.4; // 0.4kg CO2 per mile for average car
      return {
        response: `Logged a ${miles}-mile drive. This added around ${footprint.toFixed(1)} kg of CO2 to your footprint. Let's try carpooling or biking next time to save emissions!`,
        activity: { type: "travel", detail: `Logged ${miles} mile gas drive`, impact: footprint, points: 5 }
      };
    }

    if (query.includes("bike") || query.includes("bicycle") || query.includes("cycled") || query.includes("walked") || query.includes("ran")) {
      const milesMatch = query.match(/\d+/);
      const miles = milesMatch ? parseInt(milesMatch[0]) : 3;
      const savings = miles * 0.4;
      return {
        response: `Outstanding! Logging a ${miles}-mile zero-emission trip. You saved ${savings.toFixed(1)} kg of CO2 compared to driving. I've updated your EcoScore!`,
        activity: { type: "travel", detail: `Cycled/walked ${miles} miles`, impact: -savings, points: 35 }
      };
    }

    if (query.includes("bus") || query.includes("train") || query.includes("transit") || query.includes("metro")) {
      const milesMatch = query.match(/\d+/);
      const miles = milesMatch ? parseInt(milesMatch[0]) : 8;
      const savings = miles * 0.3; // difference between transit and car
      return {
        response: `Great choices! Logging an ${miles}-mile public transit commute. This saved ${savings.toFixed(1)} kg of CO2 compared to driving solo. Keep it up!`,
        activity: { type: "travel", detail: `${miles} mile transit trip`, impact: -savings, points: 25 }
      };
    }

    // Check for diet logs
    if (query.includes("vegan") || query.includes("plant-based") || query.includes("plant based")) {
      return {
        response: `Wonderful! A plant-based meal reduces carbon footprint by about 3.1 kg compared to a standard meat dish. Logging your vegan meal now!`,
        activity: { type: "diet", detail: "Plant-based vegan meal", impact: -3.1, points: 40 }
      };
    }

    if (query.includes("vegetarian") || query.includes("no meat")) {
      return {
        response: `Awesome! Opting for vegetarian options helps conserve resources and saves roughly 1.8 kg of CO2 per serving. Logged!`,
        activity: { type: "diet", detail: "Vegetarian meal", impact: -1.8, points: 30 }
      };
    }

    if (query.includes("beef") || query.includes("steak") || query.includes("burger")) {
      return {
        response: `Logged your meat dish. Beef has a high emissions intensity (approx 6.2 kg CO2 per portion). Trying a meatless alternative tomorrow is a great goal!`,
        activity: { type: "diet", detail: "Beef meal logged", impact: 6.2, points: 5 }
      };
    }

    // Check for water logs
    if (query.includes("shower")) {
      const minsMatch = query.match(/\d+/);
      const mins = minsMatch ? parseInt(minsMatch[0]) : 8;
      if (mins <= 5) {
        return {
          response: `Excellent! Keeping your shower to just ${mins} minutes saves a massive amount of water heating energy. Saved 1.2 kg CO2!`,
          activity: { type: "water", detail: `${mins} min short shower`, impact: -1.2, points: 25 }
        };
      } else {
        return {
          response: `Logged your ${mins} minute shower. Average showers are 8 minutes. Aiming for under 5 minutes next time will save water and heating energy!`,
          activity: { type: "water", detail: `${mins} min shower`, impact: 0.4, points: 10 }
        };
      }
    }

    // Energy actions
    if (query.includes("lights") || query.includes("light bulb") || query.includes("led")) {
      return {
        response: `Perfect. Turning off lights when leaving a room is simple but effective. Saved 0.4 kg CO2!`,
        activity: { type: "energy", detail: "Switched off unused lights", impact: -0.4, points: 15 }
      };
    }

    if (query.includes("unplug") || query.includes("standby") || query.includes("charger")) {
      return {
        response: `Smart habit! Vampire power accounts for up to 10% of household electricity. Saved 0.6 kg CO2 by unplugging!`,
        activity: { type: "energy", detail: "Unplugged standby chargers", impact: -0.6, points: 20 }
      };
    }

    // General conversational queries
    if (query.includes("hello") || query.includes("hi") || query.includes("hey")) {
      return { response: "Hello! I'm here. How did your carbon footprint tracking go today? Tell me what activities you performed, e.g., 'I walked 2 miles' or 'had a vegan lunch'." };
    }

    if (query.includes("score") || query.includes("ecoscore")) {
      return { response: `Your current EcoScore is ${state.ecoScore}/100. You are doing better than 68% of your neighbors! Unplugging idle devices or taking a short shower today can boost it further.` };
    }

    if (query.includes("badge") || query.includes("award")) {
      return { response: "You have unlocked 2 out of 5 badges! The next closest is 'Zero Waste Padawan'. You can unlock it by logging a plastic-free receipt scan." };
    }

    if (query.includes("help") || query.includes("what can i say")) {
      return { response: "You can say things like: 'I rode my bike 5 miles', 'took a 4 minute shower', 'unplugged my TV', 'had a plant based dinner', or upload a receipt to log shopping waste." };
    }

    // Default response
    return {
      response: `I've noted that! Analyzing your habits for sustainability optimization. Try saying things like 'I walked to work today' or 'I turned off the AC' to log explicit improvements.`
    };
  }

  elements.sendChatBtn.addEventListener("click", () => {
    handleUserMessage(elements.chatInput.value);
  });

  elements.chatInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      handleUserMessage(elements.chatInput.value);
    }
  });

  elements.micBtn.addEventListener("click", () => {
    if (recognition) {
      recognition.start();
    }
  });

  // --- RECEIPT SCANNER LOGIC ---
  if (typeof receiptSamples !== "undefined") {
    // Populate select element
    receiptSamples.forEach(sample => {
      const opt = document.createElement("option");
      opt.value = sample.id;
      opt.innerText = `${sample.store} (${sample.total})`;
      elements.receiptSelect.appendChild(opt);
    });

    // Handle change selection
    elements.receiptSelect.addEventListener("change", (e) => {
      const selected = receiptSamples.find(s => s.id === e.target.value);
      if (selected) {
        elements.receiptRawText.value = selected.rawText;
        elements.scanResults.classList.add("hidden");
      }
    });

    // Set default selection
    elements.receiptSelect.value = "organic";
    elements.receiptRawText.value = receiptSamples[0].rawText;
  }

  elements.scanBtn.addEventListener("click", () => {
    // Start scanning animation
    elements.scanBtn.disabled = true;
    elements.scanProgress.classList.remove("hidden");
    elements.scanResults.classList.add("hidden");

    // OCR simulation timings
    setTimeout(() => {
      const text = elements.receiptRawText.value;
      let matchedSample = receiptSamples.find(s => text.includes(s.store));
      
      // If user typed custom text, generate a fallback
      if (!matchedSample) {
        matchedSample = {
          store: "Custom Store",
          total: "$15.00",
          analysis: {
            sustainabilityRating: "Moderate",
            sustainabilityScore: 60,
            totalPlasticGrams: 35,
            carbonFootprintKg: 3.5,
            carbonSavedKg: 0.5,
            items: [
              { name: "General Shopping Items", plastic: "35g mixed plastic wrap", impact: "Standard Emissions" }
            ],
            pointsEarned: 25
          }
        };
      }

      // Display results
      elements.scanProgress.classList.add("hidden");
      elements.scanResults.classList.remove("hidden");
      elements.scanBtn.disabled = false;

      // Render items
      const itemsList = document.getElementById("scan-items-list");
      itemsList.innerHTML = "";
      
      matchedSample.analysis.items.forEach(item => {
        const itemLi = document.createElement("div");
        itemLi.className = "flex justify-between border-b border-slate-800 py-2 text-sm";
        itemLi.innerHTML = `
          <div>
            <p class="font-medium text-slate-200">${item.name}</p>
            <span class="text-xs text-rose-400">${item.plastic || item.eco}</span>
          </div>
          <span class="text-xs text-slate-400 font-semibold italic">${item.impact}</span>
        `;
        itemsList.appendChild(itemLi);
      });

      // Stats
      document.getElementById("scan-score").innerText = matchedSample.analysis.sustainabilityScore;
      document.getElementById("scan-plastic").innerText = matchedSample.analysis.totalPlasticGrams + "g";
      document.getElementById("scan-carbon").innerText = matchedSample.analysis.carbonFootprintKg + " kg";
      
      const rateBadge = document.getElementById("scan-rating");
      rateBadge.innerText = matchedSample.analysis.sustainabilityRating;
      rateBadge.className = "text-xs font-bold px-2 py-0.5 rounded ";
      if (matchedSample.analysis.sustainabilityScore >= 80) rateBadge.classList.add("bg-green-500/20", "text-green-400");
      else if (matchedSample.analysis.sustainabilityScore >= 40) rateBadge.classList.add("bg-amber-500/20", "text-amber-400");
      else rateBadge.classList.add("bg-rose-500/20", "text-rose-400");

      // Log results to main user state
      const isNegative = matchedSample.analysis.carbonSavedKg > 0;
      const carbonVal = isNegative ? -matchedSample.analysis.carbonSavedKg : matchedSample.analysis.carbonFootprintKg;
      
      // If carbon is positive (meat/plastic heavy), it's a penalty.
      // If carbon is low/saved (organic bulk), it's a credit.
      let logDetail = `Scanned receipt from ${matchedSample.store}`;
      if (matchedSample.analysis.totalPlasticGrams === 0) {
        logDetail += " (0g plastic bonus!)";
      }

      logActivity(
        "waste", 
        logDetail, 
        carbonVal, 
        matchedSample.analysis.pointsEarned
      );

    }, 3000);
  });

  // --- PITCH DECK SLIDER ---
  function renderSlide() {
    const slide = state.slides[state.currentSlide];
    if (!slide) return;

    elements.slideNum.innerText = `${state.currentSlide + 1} / ${state.slides.length}`;
    
    // Animate transition
    elements.slideCard.style.opacity = 0;
    elements.slideCard.style.transform = "translateY(10px)";
    
    setTimeout(() => {
      elements.slideCard.innerHTML = `
        <div class="flex items-center gap-4 mb-4">
          <span class="text-4xl p-2 bg-slate-800 rounded-xl border border-slate-700/60">${slide.icon}</span>
          <div>
            <span class="text-xs uppercase tracking-widest text-emerald-400 font-bold">Stark Tech Pitch Deck</span>
            <h2 class="text-2xl font-bold text-slate-100">${slide.title}</h2>
          </div>
        </div>
        <p class="text-slate-300 italic border-l-2 border-emerald-500 pl-3 mb-6 text-sm">${slide.subtitle}</p>
        <ul class="space-y-4 mb-6">
          ${slide.bullets.map(b => `
            <li class="flex items-start gap-3 text-slate-300 text-sm">
              <span class="text-emerald-500 mt-1">✦</span>
              <span>${b}</span>
            </li>
          `).join("")}
        </ul>
      `;
      
      elements.slideCard.style.opacity = 1;
      elements.slideCard.style.transform = "translateY(0)";
    }, 200);

    // Disable buttons accordingly
    elements.prevSlideBtn.disabled = state.currentSlide === 0;
    elements.nextSlideBtn.disabled = state.currentSlide === state.slides.length - 1;
  }

  elements.prevSlideBtn.addEventListener("click", () => {
    if (state.currentSlide > 0) {
      state.currentSlide--;
      renderSlide();
    }
  });

  elements.nextSlideBtn.addEventListener("click", () => {
    if (state.currentSlide < state.slides.length - 1) {
      state.currentSlide++;
      renderSlide();
    }
  });

  // --- LOW-BANDWIDTH MODE TOGGLE ---
  elements.bandwidthToggle.addEventListener("change", (e) => {
    state.liteMode = e.target.checked;
    if (state.liteMode) {
      document.body.classList.add("lite-mode");
      showNotification("Low-Bandwidth Mode activated. Animations disabled.", "info");
    } else {
      document.body.classList.remove("lite-mode");
      showNotification("Standard high-fidelity mode activated.", "info");
    }
    renderDashboard();
  });

  // --- TRANSLATION LANGUAGES BUTTONS ---
  elements.langBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      updateLanguage(lang);
    });
  });

  // --- NOTIFICATION DIALOG ---
  function showNotification(message, type = "success") {
    const container = document.getElementById("notifications-container") || createNotificationsContainer();
    const alert = document.createElement("div");
    
    let icon = "✅";
    let border = "border-emerald-500/50 text-emerald-300 bg-emerald-950/70";
    if (type === "info") {
      icon = "ℹ️";
      border = "border-blue-500/50 text-blue-300 bg-blue-950/70";
    }
    if (type === "error") {
      icon = "⚠️";
      border = "border-rose-500/50 text-rose-300 bg-rose-950/70";
    }

    alert.className = `flex items-center gap-3 p-3 rounded-lg border ${border} shadow-lg backdrop-blur-md transition-all duration-300 translate-y-4 opacity-0`;
    alert.innerHTML = `<span>${icon}</span><span class="text-sm font-medium">${message}</span>`;
    
    container.appendChild(alert);

    // Slide up
    setTimeout(() => {
      alert.classList.remove("translate-y-4", "opacity-0");
    }, 10);

    // Fade out after 4s
    setTimeout(() => {
      alert.classList.add("translate-y-[-4px]", "opacity-0");
      setTimeout(() => {
        container.removeChild(alert);
      }, 300);
    }, 4000);
  }

  function createNotificationsContainer() {
    const div = document.createElement("div");
    div.id = "notifications-container";
    div.className = "fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none";
    document.body.appendChild(div);
    return div;
  }

  // --- INITIALIZE SYSTEM ---
  updateLanguage("en");
  renderSlide();
});

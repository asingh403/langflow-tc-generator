/* ===================================
   Sample User Stories Data
   =================================== */
const userStories = [
  // Banking Domain
  {
    domain: "Banking",
    title: "Payment Processing",
    description:
      "Verify if user with valid active card can make payments successfully based on available account balance.",
  },
  {
    domain: "Banking",
    title: "Account Transfer",
    description:
      "Enable user to transfer funds between their own accounts with proper authorization and OTP verification.",
  },
  {
    domain: "Banking",
    title: "Balance Inquiry",
    description:
      "Display accurate real-time account balance and transaction history for authenticated users.",
  },
  {
    domain: "Banking",
    title: "Loan Application",
    description:
      "Allow users to apply for loans with credit score validation and document verification.",
  },
  // Finance Domain
  {
    domain: "Finance",
    title: "Investment Portfolio",
    description:
      "Track and manage investment portfolio with real-time market updates and performance metrics.",
  },
  {
    domain: "Finance",
    title: "Bill Payment",
    description:
      "Enable users to pay bills through multiple payment methods with confirmation and receipt generation.",
  },
  {
    domain: "Finance",
    title: "Tax Calculation",
    description:
      "Calculate taxes automatically based on income, deductions, and applicable tax rules.",
  },
  {
    domain: "Finance",
    title: "Expense Tracking",
    description:
      "Track and categorize expenses with monthly reports and spending analysis.",
  },
  // Insurance Domain
  {
    domain: "Insurance",
    title: "Policy Purchase",
    description:
      "Allow users to purchase insurance policies with premium calculation and immediate coverage activation.",
  },
  {
    domain: "Insurance",
    title: "Claim Submission",
    description:
      "Submit insurance claims with document upload and real-time claim status tracking.",
  },
  {
    domain: "Insurance",
    title: "Policy Renewal",
    description:
      "Renew insurance policies with updated premium quotes and coverage options.",
  },
  {
    domain: "Insurance",
    title: "Document Management",
    description:
      "Store and manage insurance documents with secure access and download options.",
  },
];

const domainPromptSuggestions = {
  Banking: [
    { label: "Transaction scenarios", prompt: "Generate positive and negative test cases for banking transactions" },
    { label: "Account security", prompt: "Generate authentication, authorization, and account security test cases for banking" },
    { label: "Banking edge cases", prompt: "Generate edge case and validation test cases for banking workflows" },
  ],
  Finance: [
    { label: "Portfolio scenarios", prompt: "Generate positive and negative test cases for investment portfolio management" },
    { label: "Financial calculations", prompt: "Generate calculation, rounding, currency, and validation test cases for finance workflows" },
    { label: "Finance edge cases", prompt: "Generate edge case and compliance test cases for finance workflows" },
  ],
  Insurance: [
    { label: "Claim scenarios", prompt: "Generate positive and negative test cases for insurance claim submission and tracking" },
    { label: "Policy lifecycle", prompt: "Generate test cases for insurance policy purchase, renewal, and expiration" },
    { label: "Insurance edge cases", prompt: "Generate document, premium, coverage, and validation edge cases for insurance workflows" },
  ],
};

/* ===================================
   Test Cases Storage
   =================================== */
let testCases = [];

/* ===================================
   DOM Elements - LAZY LOADING
   =================================== */
// NOTE: use document.body so dark-theme class matches CSS selector "body.dark-theme"
const htmlElement = document.body;
let themeToggleBtn = null;
let prevBtn = null;
let nextBtn = null;
let carouselSlides = null;
let carouselIndicators = null;
let testCasesGrid = null;
let exportBtn = null;
let captureStatus = null;
let statusMessage = null;
let chatMessagesEl = null;
let chatInputEl = null;
let chatSendBtn = null;
let storyCardsEl = null;
let testCaseSearchEl = null;
let priorityFilterEl = null;
let connectionStatusEl = null;
let promptSuggestionsEl = null;
let lastSubmittedMessage = "";
let activeDomain = "Banking";

// Initialize DOM elements after DOM is ready
function initializeDOMElements() {
  console.log("🔍 Starting DOM element initialization...");

  themeToggleBtn = document.getElementById("themeToggle");
  prevBtn = document.getElementById("prevBtn");
  nextBtn = document.getElementById("nextBtn");
  carouselSlides = document.getElementById("carouselSlides");
  carouselIndicators = document.getElementById("carouselIndicators");
  testCasesGrid = document.getElementById("testCasesGrid");
  exportBtn = document.getElementById("exportBtn");
  captureStatus = document.getElementById("captureStatus");
  statusMessage = document.getElementById("statusMessage");
  chatMessagesEl = document.getElementById("chatMessages");
  chatInputEl = document.getElementById("chatInput");
  chatSendBtn = document.getElementById("chatSendBtn");
  storyCardsEl = document.getElementById("storyCards");
  testCaseSearchEl = document.getElementById("testCaseSearch");
  priorityFilterEl = document.getElementById("priorityFilter");
  connectionStatusEl = document.getElementById("connectionStatus");
  promptSuggestionsEl = document.getElementById("promptSuggestions");

  console.log("✅ DOM Elements initialized:", {
    themeToggleBtn: !!themeToggleBtn,
    testCasesGrid: !!testCasesGrid,
    exportBtn: !!exportBtn,
  });

  // Force initial state
  updateExportButton();
}

/* ===================================
   Carousel Variables
   =================================== */
let currentSlide = 0;

/* ===================================
   Initialize App
   =================================== */
function initializeApp() {
  console.log("🚀 App Initialization Started");
  console.log("📄 DOM Content Ready:", document.readyState);

  try {
    initializeDOMElements();
    console.log("✅ DOM elements loaded");
  } catch (e) {
    console.error("❌ Error initializing DOM elements:", e);
  }

  try {
    loadTheme();
    console.log("✅ Theme loaded");
  } catch (e) {
    console.error("❌ Error loading theme:", e);
  }

  try {
    initializeCarousel();
    console.log("✅ Carousel initialized");
  } catch (e) {
    console.error("❌ Error initializing carousel:", e);
  }

  try {
    initializeDomainCards();
    console.log("✅ Domain cards initialized");
  } catch (e) {
    console.error("❌ Error initializing domain cards:", e);
  }

  try {
    attachEventListeners();
    console.log("✅ Event listeners attached");
  } catch (e) {
    console.error("❌ Error attaching event listeners:", e);
  }

  try {
    loadTestCasesFromStorage();
    console.log("✅ Test cases loaded from storage");
  } catch (e) {
    console.error("❌ Error loading test cases:", e);
  }

  try {
    setupChatObserver();
    console.log("✅ Chat observer set up");
  } catch (e) {
    console.error("❌ Error setting up chat observer:", e);
  }

  try {
    updateExportButton();
    console.log("✅ Export button updated");
  } catch (e) {
    console.error("❌ Error updating export button:", e);
  }

  console.log("🎉 App Initialization Complete");
}

/* ===================================
   Theme Management
   =================================== */
function loadTheme() {
  const savedTheme = localStorage.getItem("theme") || "light";
  setTheme(savedTheme);
}

function setTheme(theme) {
  const themeIcon = themeToggleBtn?.querySelector(".theme-icon");
  if (theme === "dark") {
    htmlElement.classList.add("dark-theme");
    if (themeIcon) themeIcon.textContent = "☀️";
    if (themeToggleBtn) themeToggleBtn.setAttribute("aria-label", "Switch to light theme");
  } else {
    htmlElement.classList.remove("dark-theme");
    if (themeIcon) themeIcon.textContent = "🌙";
    if (themeToggleBtn) themeToggleBtn.setAttribute("aria-label", "Switch to dark theme");
  }
  localStorage.setItem("theme", theme);
}

function toggleTheme() {
  const currentTheme = htmlElement.classList.contains("dark-theme")
    ? "dark"
    : "light";
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  setTheme(newTheme);
}

/* ===================================
   Carousel Functions
   =================================== */
function initializeCarousel() {
  if (!carouselSlides || !carouselIndicators) {
    console.log("⚠️ Carousel elements not found (carousel is hidden)");
    return;
  }
  renderCarouselSlides();
  renderCarouselIndicators();
  updateCarouselPosition();
}

function renderCarouselSlides() {
  if (!carouselSlides) return;
  carouselSlides.innerHTML = userStories
    .map(
      (story, index) => `
    <div class="carousel-slide" data-index="${index}" title="Click to populate">
      <div class="slide-domain">${story.domain}</div>
      <div class="slide-title">${story.title}</div>
      <div class="slide-description">${story.description}</div>
    </div>
  `,
    )
    .join("");
}

function renderCarouselIndicators() {
  if (!carouselIndicators) return;
  carouselIndicators.innerHTML = userStories
    .map(
      (_, index) => `
    <div class="indicator ${index === 0 ? "active" : ""}" data-index="${index}"></div>
  `,
    )
    .join("");

  // Add click listeners to indicators
  document.querySelectorAll(".indicator").forEach((indicator) => {
    indicator.addEventListener("click", () => {
      currentSlide = parseInt(indicator.dataset.index);
      updateCarouselPosition();
    });
  });
}

function updateCarouselPosition() {
  if (!carouselSlides) return;
  const offset = -currentSlide * 100;
  carouselSlides.style.transform = `translateX(${offset}%)`;

  // Update indicators
  document.querySelectorAll(".indicator").forEach((indicator, index) => {
    indicator.classList.toggle("active", index === currentSlide);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % userStories.length;
  updateCarouselPosition();
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + userStories.length) % userStories.length;
  updateCarouselPosition();
}

/* ===================================
   Domain Cards Section
   =================================== */
function initializeDomainCards() {
  const domainCardsGrid = document.getElementById("domainCardsGrid");
  if (!domainCardsGrid) return;

  // Get unique domains with count
  const domainCounts = {};
  userStories.forEach((story) => {
    domainCounts[story.domain] = (domainCounts[story.domain] || 0) + 1;
  });

  const domainIcons = {
    Banking: "🏦",
    Finance: "💰",
    Insurance: "🛡️",
    "E-commerce": "🛒",
    Healthcare: "🏥",
    HR: "👥",
  };

  domainCardsGrid.innerHTML = Object.entries(domainCounts)
    .map(([domain, count]) => `
      <button class="domain-card ${domain === activeDomain ? "active" : ""}" data-domain="${domain}"
        role="tab" aria-selected="${domain === activeDomain}">
        <span class="domain-card-icon" aria-hidden="true">${domainIcons[domain] || "📋"}</span>
        <span>${domain}</span><span class="domain-count">${count}</span>
      </button>`)
    .join("");

  // Add click listeners to domain cards
  document.querySelectorAll(".domain-card").forEach((card) => {
    card.addEventListener("click", () => {
      activeDomain = card.dataset.domain;
      document.querySelectorAll(".domain-card").forEach((tab) => {
        const selected = tab.dataset.domain === activeDomain;
        tab.classList.toggle("active", selected);
        tab.setAttribute("aria-selected", String(selected));
      });
      renderStoryCards();
      renderPromptSuggestions();
    });
  });
  renderStoryCards();
  renderPromptSuggestions();
}

function renderPromptSuggestions() {
  if (!promptSuggestionsEl) return;
  const suggestions = domainPromptSuggestions[activeDomain] || [];
  promptSuggestionsEl.innerHTML = "";

  suggestions.forEach(({ label, prompt }) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "prompt-chip";
    chip.textContent = label;
    chip.dataset.prompt = prompt;
    chip.addEventListener("click", () => {
      if (!chatInputEl) return;
      chatInputEl.value = prompt;
      chatInputEl.focus();
    });
    promptSuggestionsEl.appendChild(chip);
  });
}

function renderStoryCards() {
  if (!storyCardsEl) return;
  storyCardsEl.innerHTML = userStories
    .filter((story) => story.domain === activeDomain)
    .map((story) => `
      <button class="story-card" data-title="${escapeHtml(story.title)}" data-description="${escapeHtml(story.description)}">
        <strong>${escapeHtml(story.title)}</strong>
        <span>${escapeHtml(story.description)}</span>
        <em>Use story <span aria-hidden="true">→</span></em>
      </button>`)
    .join("");
  storyCardsEl.querySelectorAll(".story-card").forEach((card) => {
    card.addEventListener("click", () => {
      if (!chatInputEl) return;
      chatInputEl.value = `Generate comprehensive positive, negative, and edge-case test cases for: ${card.dataset.title}. ${card.dataset.description}`;
      chatInputEl.focus();
      card.classList.add("selected");
      setTimeout(() => card.classList.remove("selected"), 700);
    });
  });
}

/* ===================================
   Event Listeners
   =================================== */
function attachEventListeners() {
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", toggleTheme);
    console.log("✅ Theme toggle listener attached");
  } else {
    console.warn("⚠️ Theme toggle button not found");
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", prevSlide);
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", nextSlide);
  }

  if (exportBtn) {
    exportBtn.addEventListener("click", exportToExcel);
    console.log("✅ Export button listener attached");
  } else {
    console.warn("⚠️ Export button not found");
  }

  if (chatSendBtn) {
    chatSendBtn.addEventListener("click", sendChatMessage);
    console.log("✅ Chat send button listener attached");
  }

  if (chatInputEl) {
    chatInputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendChatMessage();
      }
    });
  }

  if (testCaseSearchEl) testCaseSearchEl.addEventListener("input", renderTestCases);
  if (priorityFilterEl) priorityFilterEl.addEventListener("change", renderTestCases);
  window.addEventListener("online", () => setConnectionState("ready", "Ready"));
  window.addEventListener("offline", () => setConnectionState("offline", "Offline"));
}

function setConnectionState(state, label) {
  if (!connectionStatusEl) return;
  connectionStatusEl.className = `connection-status ${state}`;
  const labelEl = document.getElementById("connectionLabel");
  if (labelEl) labelEl.textContent = label;
}

/* ===================================
   Custom Chat - Langflow API
   =================================== */
async function sendChatMessage() {
  if (!chatInputEl || !chatMessagesEl) return;
  const message = chatInputEl.value.trim();
  if (!message) return;

  chatInputEl.value = "";
  lastSubmittedMessage = message;
  if (chatSendBtn) chatSendBtn.disabled = true;
  if (chatMessagesEl) chatMessagesEl.setAttribute("aria-busy", "true");
  setConnectionState("working", "Generating");

  appendChatMessage("user", message);

  const loadingId = "loading-" + Date.now();
  appendChatMessage("bot", "⏳ Generating...", "loading", loadingId);

  try {
    const response = await fetch(
      "http://localhost:7860/api/v1/run/050f82f5-da50-42a6-bc64-51b0b0dd8fa2",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "sk-9Z9XycvZ7hVcTJutMkC2srp3dLExg6U18Pzq6aBkaqc",
        },
        body: JSON.stringify({
          input_value: message,
          input_type: "chat",
          output_type: "chat",
        }),
      },
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    console.log(
      "🔍 Raw Langflow response:",
      JSON.stringify(data).substring(0, 500),
    );

    // Try all known Langflow response structures
    let botText =
      data?.outputs?.[0]?.outputs?.[0]?.results?.message?.text ||
      data?.outputs?.[0]?.outputs?.[0]?.messages?.[0]?.message ||
      data?.outputs?.[0]?.outputs?.[0]?.results?.text ||
      data?.outputs?.[0]?.results?.message?.text ||
      data?.result?.message?.text ||
      data?.result?.text ||
      data?.message ||
      data?.text ||
      data?.response ||
      null;

    // Last-resort: recursively find any text string in the response
    if (!botText) {
      const findText = (obj, depth = 0) => {
        if (depth > 6 || !obj) return null;
        if (typeof obj === "string" && obj.trim().length > 10) return obj;
        if (Array.isArray(obj)) {
          for (const v of obj) {
            const r = findText(v, depth + 1);
            if (r) return r;
          }
        } else if (typeof obj === "object") {
          for (const v of Object.values(obj)) {
            const r = findText(v, depth + 1);
            if (r) return r;
          }
        }
        return null;
      };
      botText = findText(data);
    }

    botText = normalizeStraightQuotes(botText || "No response received from Langflow.");
    console.log(
      "📝 Extracted bot text (first 300 chars):",
      botText.substring(0, 300),
    );

    const loadingEl = document.getElementById(loadingId);
    if (loadingEl) (loadingEl.closest(".chat-message-wrapper") || loadingEl).remove();

    appendChatMessage("bot", botText);

    // Parse response DIRECTLY — no DOM scraping, no shadow DOM issues
    detectAndParseTestCases(botText);
    setConnectionState("ready", "Connected");
  } catch (error) {
    const loadingEl = document.getElementById(loadingId);
    if (loadingEl) (loadingEl.closest(".chat-message-wrapper") || loadingEl).remove();
    appendChatMessage(
      "bot",
      `❌ Error connecting to Langflow at http://localhost:7860\n\n${error.message}`,
      "error",
    );
    appendRetryAction();
    setConnectionState(navigator.onLine ? "error" : "offline", navigator.onLine ? "Connection error" : "Offline");
    console.error("Chat API error:", error);
  } finally {
    if (chatSendBtn) chatSendBtn.disabled = false;
    if (chatMessagesEl) chatMessagesEl.setAttribute("aria-busy", "false");
    if (chatInputEl) chatInputEl.focus();
  }
}

function appendRetryAction() {
  if (!chatMessagesEl || !lastSubmittedMessage) return;
  const button = document.createElement("button");
  button.className = "retry-button";
  button.textContent = "↻ Retry last request";
  button.addEventListener("click", () => {
    chatInputEl.value = lastSubmittedMessage;
    button.remove();
    sendChatMessage();
  });
  chatMessagesEl.appendChild(button);
}

function appendChatMessage(role, text, extraClass = "", id = "") {
  if (!chatMessagesEl) return;
  const messageText = role === "bot" ? normalizeStraightQuotes(text) : text;
  // Remove welcome message if present
  const welcome = chatMessagesEl.querySelector(".chat-welcome-msg");
  if (welcome) welcome.remove();

  const wrapper = document.createElement("div");
  wrapper.className = `chat-message-wrapper ${role}`;

  const avatar = document.createElement("span");
  avatar.className = "chat-avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = role === "user" ? "You" : "AI";
  wrapper.appendChild(avatar);

  const div = document.createElement("div");
  div.className = ("chat-message " + role + " " + extraClass).trim();
  if (id) div.id = id;
  div.textContent = messageText;
  wrapper.appendChild(div);

  // Copy button only on completed bot messages
  if (
    role === "bot" &&
    !extraClass.includes("loading") &&
    !extraClass.includes("error")
  ) {
    const copyBtn = document.createElement("button");
    copyBtn.className = "chat-copy-btn";
    copyBtn.title = "Copy to clipboard";
    copyBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Copy`;
    copyBtn.addEventListener("click", () => {
      const doCopy = () => {
        copyBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Copied!`;
        copyBtn.classList.add("copied");
        setTimeout(() => {
          copyBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Copy`;
          copyBtn.classList.remove("copied");
        }, 2000);
      };
      if (navigator.clipboard) {
        navigator.clipboard
          .writeText(messageText)
          .then(doCopy)
          .catch(() => {
            const ta = document.createElement("textarea");
            ta.value = messageText;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
            doCopy();
          });
      } else {
        const ta = document.createElement("textarea");
        ta.value = messageText;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        doCopy();
      }
    });
    wrapper.appendChild(copyBtn);
  }

  chatMessagesEl.appendChild(wrapper);
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
}

/* ===================================
   Chat Observer - Auto-Detect Test Cases
   =================================== */
function setupChatObserver() {
  // Load any previously stored test cases
  loadTestCasesFromStorage();
}

function detectAndParseTestCases(directText = null) {
  // Use directly provided text (from API response) or fall back to reading chat messages DOM
  let allText = directText;
  if (!allText) {
    const msgs = document.getElementById("chatMessages");
    allText = msgs ? msgs.innerText || msgs.textContent || "" : "";
  }
  allText = normalizeStraightQuotes(allText);

  // Look for table format: |cell|cell|cell|
  const tableRegex = /\|[^\n]+\|/gm;
  const matches = allText.match(tableRegex);

  if (matches && matches.length > 0) {
    console.log(
      `📊 Found ${matches.length} potential table rows in chat`,
      matches,
    );

    // Check if it looks like a test case table (should have multiple rows and pipe separators)
    const potentialTables = [];
    let currentTable = [];

    for (const line of allText.split("\n")) {
      if (line.includes("|")) {
        currentTable.push(line);
      } else if (currentTable.length > 0) {
        potentialTables.push(currentTable);
        currentTable = [];
      }
    }
    if (currentTable.length > 0) {
      potentialTables.push(currentTable);
    }

    console.log(`📋 Found ${potentialTables.length} potential tables to parse`);

    // Parse each table
    for (
      let tableIndex = 0;
      tableIndex < potentialTables.length;
      tableIndex++
    ) {
      const table = potentialTables[tableIndex];
      const parsed = parseMarkdownTable(table);
      if (parsed && parsed.length > 0) {
        console.log(
          `✅ Successfully parsed table ${tableIndex + 1} with ${parsed.length} test cases`,
        );
        testCases = parsed;
        saveTestCasesToStorage();
        renderTestCases();
        updateExportButton();
        console.log(
          `🎯 Export button state updated. testCases.length:`,
          testCases.length,
        );
        showStatus(
          `✅ Auto-detected ${parsed.length} test case(s) from chat`,
          "success",
        );
        return;
      }
    }

    console.warn(
      "⚠️ No valid test case tables found in the detected table format",
    );
  }

  // ── Fallback: plain-text labelled format ─────────────────────
  // Handles responses like:
  //   Test Case ID: TC001
  //   Title: Verify login
  //   Steps: 1. Open app...
  //   Expected Result: Dashboard shown
  console.log("🔄 No table found, trying plain-text parser...");
  const plainParsed = parsePlainTextTestCases(allText);
  if (plainParsed.length > 0) {
    console.log(
      `✅ Plain-text parser found ${plainParsed.length} test case(s)`,
    );
    testCases = plainParsed;
    saveTestCasesToStorage();
    renderTestCases();
    updateExportButton();
    showStatus(
      `✅ Auto-detected ${plainParsed.length} test case(s) from chat`,
      "success",
    );
    return;
  }

  console.warn("⚠️ Could not detect test cases in table or plain-text format");
}

/* ===================================
   Plain-Text Test Case Parser
   Handles labelled format: "Test Case ID:", "Title:", "Steps:", etc.
   =================================== */
function parsePlainTextTestCases(text) {
  if (!text) return [];
  const results = [];
  const seenIds = new Set();

  // Split at each "Test Case" boundary using split+lookahead (avoids infinite-loop from exec+lookahead)
  let blocks = text
    .split(/\n(?=(?:Test\s+Case\s*(?:ID|No|#|Title)?[:\s]|TC[_\-\s]*\d))/i)
    .filter((b) => b.trim().length > 20);

  // If no markers found, fall back to blank-line splitting
  if (blocks.length <= 1) {
    blocks = text.split(/\n{2,}/).filter((b) => b.trim().length > 20);
  }

  for (const block of blocks) {
    if (block.trim().length < 15) continue;
    const lines = block
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l);
    if (lines.length < 2) continue;

    const tc = {
      id: "",
      name: "",
      priority: "Medium",
      description: "",
      prerequisite: "",
      testSteps: "",
      expectedOutput: "",
    };
    let field = null;

    for (const line of lines) {
      const kv = line.match(/^([^:]{1,60}):\s*(.*)/);
      if (kv) {
        const key = kv[1].toLowerCase().trim();
        const val = kv[2].trim();

        if (
          /test\s*case\s*(id|no|#|num)|^id$|^tc\s*id$|^case\s*id$/.test(key)
        ) {
          tc.id = val || kv[1];
          field = null;
        } else if (
          /^title$|test\s*case\s*name|test\s*name|^name$|^scenario$|^test\s*scenario$/.test(
            key,
          )
        ) {
          tc.name = val;
          field = null;
        } else if (/^priority$/.test(key)) {
          const p = val.charAt(0).toUpperCase() + val.slice(1).toLowerCase();
          tc.priority = ["High", "Medium", "Low"].includes(p) ? p : "Medium";
          field = null;
        } else if (/^description$|^objective$|^summary$/.test(key)) {
          tc.description = val;
          field = "description";
        } else if (/pre.?condition|pre.?req|precondition|^setup$/.test(key)) {
          tc.prerequisite = val;
          field = "prerequisite";
        } else if (
          /^steps?$|^test\s*steps?$|^actions?$|^procedure$/.test(key)
        ) {
          tc.testSteps = val;
          field = "testSteps";
        } else if (/expected\s*(result|output)|^result$|^outcome$/.test(key)) {
          tc.expectedOutput = val;
          field = "expectedOutput";
        } else if (field) {
          // Unknown label while inside a field — append to current field
          tc[field] += (tc[field] ? "\n" : "") + line;
        }
      } else if (field) {
        // Continuation line (e.g. numbered steps like "1. Open app")
        tc[field] += (tc[field] ? "\n" : "") + line;
      }
    }

    if (!tc.name && !tc.id) continue;
    if (!tc.name) tc.name = tc.id;
    if (!tc.id) tc.id = "TC" + String(results.length + 1).padStart(3, "0");

    const key = tc.id || tc.name;
    if (seenIds.has(key)) continue;
    seenIds.add(key);
    results.push(tc);
  }

  return results;
}

function parseMarkdownTable(tableLines) {
  if (tableLines.length < 2) return [];
  try {
    // Strip markdown bold/italic/code formatting from cell text
    const strip = (t) =>
      (t || "")
        .replace(/\*\*/g, "")
        .replace(/\*/g, "")
        .replace(/`/g, "")
        .trim();

    // Parse header row using slice(1,-1) to preserve empty columns
    const headerLine = tableLines[0];
    const rawHeaders = headerLine
      .split("|")
      .slice(1, -1)
      .map((h) => strip(h).toLowerCase());
    if (rawHeaders.length === 0) return [];

    // Dynamically map column indices to field names (order-independent)
    const col = {};
    rawHeaders.forEach((h, i) => {
      if (
        col.id === undefined &&
        /\bid\b|^tc$|^no\.?$|^s\.?no\.?$|^#$|serial|sl/.test(h)
      )
        col.id = i;
      if (
        col.name === undefined &&
        /name|title|test case|case name|summary/.test(h)
      )
        col.name = i;
      if (col.priority === undefined && /prior/.test(h)) col.priority = i;
      if (
        col.description === undefined &&
        /desc|scenario|objective/.test(h) &&
        i !== col.name
      )
        col.description = i;
      if (
        col.prerequisite === undefined &&
        /pre.?req|precond|pre.?condition|setup|depend/.test(h)
      )
        col.prerequisite = i;
      if (col.testSteps === undefined && /step|action|procedure|input/.test(h))
        col.testSteps = i;
      if (
        col.expectedOutput === undefined &&
        /expect|result|output|outcome/.test(h)
      )
        col.expectedOutput = i;
    });

    // Need at least a name or id column — otherwise it's not a test case table
    if (col.name === undefined && col.id === undefined) {
      console.warn("⚠️ No recognisable test case header found in:", rawHeaders);
      return [];
    }

    const parsed = [];
    const seenIds = new Set();

    for (let i = 1; i < tableLines.length; i++) {
      const line = tableLines[i];
      if (line.match(/^[\s|:-]*$/)) continue; // skip separator rows

      const cells = line
        .split("|")
        .slice(1, -1)
        .map((c) => strip(c));
      if (cells.length < 2) continue;

      const id =
        col.id !== undefined
          ? cells[col.id] || ""
          : `TC${String(parsed.length + 1).padStart(3, "0")}`;
      const name =
        col.name !== undefined
          ? cells[col.name] || ""
          : cells[col.id !== undefined ? 1 : 0] || "";

      if (!name) continue;
      const idKey = id || name;
      if (seenIds.has(idKey)) continue;
      seenIds.add(idKey);

      const rawPriority =
        col.priority !== undefined ? cells[col.priority] || "" : "";
      const validP = ["High", "Medium", "Low"];
      const normPriority =
        validP.find((p) => p.toLowerCase() === rawPriority.toLowerCase()) ||
        "Medium";

      parsed.push({
        id: id || `TC${String(parsed.length + 1).padStart(3, "0")}`,
        name,
        priority: normPriority,
        description:
          col.description !== undefined ? cells[col.description] || "" : "",
        prerequisite:
          col.prerequisite !== undefined ? cells[col.prerequisite] || "" : "",
        testSteps:
          col.testSteps !== undefined ? cells[col.testSteps] || "" : "",
        expectedOutput:
          col.expectedOutput !== undefined
            ? cells[col.expectedOutput] || ""
            : "",
      });
    }

    console.log(
      `✅ Parsed ${parsed.length} test cases from table. Column map:`,
      col,
    );
    return parsed;
  } catch (error) {
    console.error("Error parsing table:", error);
    return [];
  }
}

function parseTestSteps(testStepsString) {
  if (!testStepsString) return [];
  // Remove leading label like "Steps:" or "Test Steps:"
  let steps = testStepsString.replace(/^[^:]*:\s*/, "").trim();
  if (!steps) return [];

  // 1. Split by newlines (plain-text parser stores steps line-by-line)
  const byNewline = steps
    .split(/\n/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  if (byNewline.length > 1) return byNewline;

  // 2. Split by semicolons
  const bySemicolon = steps
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  if (bySemicolon.length > 1) return bySemicolon;

  // 3. Split on inline numbered steps: "1. Foo 2. Bar 3. Baz"
  const byNumber = steps
    .split(/(?=\d+\.\s)/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  if (byNumber.length > 1) return byNumber;

  return [steps];
}

function renderTestCases() {
  if (!testCasesGrid) {
    console.warn("⚠️ Test cases grid not found");
    return;
  }
  updateTestCaseSummary();
  if (testCases.length === 0) {
    testCasesGrid.innerHTML =
      '<div class="empty-state"><span class="empty-icon" aria-hidden="true">☷</span><strong>No test cases yet</strong><span>Generate test cases in the chat to review them here.</span></div>';
    return;
  }

  const query = (testCaseSearchEl?.value || "").trim().toLowerCase();
  const priority = priorityFilterEl?.value || "All";
  const visibleCases = testCases
    .map((testCase, originalIndex) => ({ testCase, originalIndex }))
    .filter(({ testCase }) => priority === "All" || testCase.priority === priority)
    .filter(({ testCase }) => !query || Object.values(testCase).some((value) => String(value || "").toLowerCase().includes(query)));

  if (visibleCases.length === 0) {
    testCasesGrid.innerHTML = '<div class="empty-state compact"><strong>No matching test cases</strong><span>Change the search or priority filter.</span></div>';
    return;
  }

  testCasesGrid.innerHTML = `
    <div class="tc-accordion">
      ${visibleCases
        .map(({ testCase, originalIndex: index }) => {
          // Format Pre-Requisite: split by semicolons into a list
          const prereqItems = testCase.prerequisite
            ? testCase.prerequisite
                .split(";")
                .map((s) => s.trim())
                .filter((s) => s.length > 0)
            : [];
          const prereqHTML =
            prereqItems.length > 1
              ? `<ul class="prereq-list">${prereqItems.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>`
              : prereqItems.length === 1
                ? `<span>${escapeHtml(prereqItems[0])}</span>`
                : "";

          // Format Test Steps: strip any existing leading numbers before wrapping in <ol><li>
          const steps = parseTestSteps(testCase.testSteps);
          const stepsHTML =
            steps.length > 0
              ? `<ol class="test-steps-list">${steps.map((s) => `<li>${escapeHtml(s.replace(/^\d+\.\s*/, ""))}</li>`).join("")}</ol>`
              : testCase.testSteps
                ? `<p>${escapeHtml(testCase.testSteps)}</p>`
                : "<p>—</p>";

          return `
          <div class="tc-item" data-index="${index}" data-priority="${escapeHtml(testCase.priority)}">
            <button class="tc-item-header" onclick="toggleTestCase(${index})" aria-expanded="false">
              <span class="tc-item-number">${escapeHtml(testCase.id)}</span>
              <span class="tc-item-title">${escapeHtml(testCase.name)}</span>
              <span class="priority-badge priority-${testCase.priority.toLowerCase()}">${escapeHtml(testCase.priority)}</span>
              <span class="tc-item-chevron">▶</span>
            </button>
            <div class="tc-item-body" hidden>
              <table class="test-case-grid-table">
                <tbody>
                  ${testCase.description ? `<tr><th>Description</th><td>${escapeHtml(testCase.description)}</td></tr>` : ""}
                  ${testCase.prerequisite ? `<tr><th>Pre-Requisite</th><td>${prereqHTML}</td></tr>` : ""}
                  ${testCase.testSteps ? `<tr><th>Test Steps</th><td>${stepsHTML}</td></tr>` : ""}
                  ${testCase.expectedOutput ? `<tr><th>Expected Output</th><td>${escapeHtml(testCase.expectedOutput)}</td></tr>` : ""}
                </tbody>
              </table>
              <button class="remove-btn" onclick="removeTestCase(${index})">✕ Remove</button>
            </div>
          </div>`;
        })
        .join("")}
    </div>`;
}

function updateTestCaseSummary() {
  const counts = { High: 0, Medium: 0, Low: 0 };
  testCases.forEach((testCase) => {
    if (counts[testCase.priority] !== undefined) counts[testCase.priority]++;
  });
  const values = { totalCount: testCases.length, highCount: counts.High, mediumCount: counts.Medium, lowCount: counts.Low };
  Object.entries(values).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  });
}

function toggleTestCase(index) {
  const item = testCasesGrid.querySelector(`.tc-item[data-index="${index}"]`);
  if (!item) return;
  const header = item.querySelector(".tc-item-header");
  const body = item.querySelector(".tc-item-body");
  const chevron = item.querySelector(".tc-item-chevron");
  const isOpen = !body.hidden;
  body.hidden = isOpen;
  chevron.textContent = isOpen ? "▶" : "▼";
  header.setAttribute("aria-expanded", String(!isOpen));
  item.classList.toggle("tc-item--open", !isOpen);
}

function removeTestCase(index) {
  if (confirm("Are you sure you want to remove this test case?")) {
    testCases.splice(index, 1);
    saveTestCasesToStorage();
    renderTestCases();
    updateExportButton();
    showStatus("Test case removed", "success");
  }
}

function updateExportButton() {
  if (!exportBtn) {
    console.warn("⚠️ Export button not found");
    return;
  }
  const isDisabled = testCases.length === 0;
  exportBtn.disabled = isDisabled;
  console.log(
    `🔘 Export button disabled state: ${isDisabled}, testCases.length: ${testCases.length}`,
  );
}

/* ===================================
   Excel Export Functionality
   =================================== */
function exportToExcel() {
  if (testCases.length === 0) {
    alert("No test cases to export. Generate test cases first.");
    return;
  }
  if (typeof XLSX === "undefined") {
    console.warn("XLSX not loaded, falling back to CSV export");
    exportToCSV();
    return;
  }

  try {
    // Prepare data for Excel
    const excelData = testCases.map((tc) => {
      const steps = parseTestSteps(tc.testSteps);
      const stepsText =
        steps.length > 0
          ? steps
              .map((step, i) => `${i + 1}. ${step.replace(/^\d+\.\s*/, "")}`)
              .join("\n")
          : tc.testSteps;

      return {
        Id: tc.id,
        "Test Case Name": tc.name,
        Priority: tc.priority,
        Description: tc.description,
        "Pre-Requisite": tc.prerequisite
          ? tc.prerequisite
              .split(";")
              .map((s) => s.trim())
              .filter((s) => s)
              .join("\n")
          : "",
        "Test Steps": stepsText,
        "Expected Output": tc.expectedOutput || "",
      };
    });

    // Create workbook
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(excelData);

    // Set column widths
    const columnWidths = [
      { wch: 12 }, // Id
      { wch: 25 }, // Test Case Name
      { wch: 10 }, // Priority
      { wch: 30 }, // Description
      { wch: 20 }, // Pre-Requisite
      { wch: 35 }, // Test Steps
      { wch: 25 }, // Expected Output
    ];
    worksheet["!cols"] = columnWidths;

    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, "Test Cases");

    // Generate filename with timestamp
    const timestamp = new Date().toISOString().split("T")[0];
    const filename = `testcases_${timestamp}.xlsx`;

    // Download file
    XLSX.writeFile(workbook, filename);

    showStatus(
      `✅ Excel file "${filename}" downloaded successfully!`,
      "success",
    );
  } catch (error) {
    console.error("Error exporting to Excel:", error);
    alert("Error exporting to Excel: " + error.message);
  }
}

/* ===================================
   CSV Fallback Export
   =================================== */
function exportToCSV() {
  const headers = [
    "ID",
    "Test Case Name",
    "Priority",
    "Description",
    "Pre-Requisite",
    "Test Steps",
    "Expected Output",
  ];
  const rows = testCases.map((tc) => [
    tc.id,
    tc.name,
    tc.priority,
    tc.description,
    tc.prerequisite
      ? tc.prerequisite
          .split(";")
          .map((s) => s.trim())
          .filter((s) => s)
          .join("\n")
      : "",
    tc.testSteps
      ? parseTestSteps(tc.testSteps)
          .map((s, i) => `${i + 1}. ${s.replace(/^\d+\.\s*/, "")}`)
          .join("\n")
      : "",
    tc.expectedOutput || "",
  ]);
  const csv = [headers, ...rows]
    .map((row) =>
      row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","),
    )
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `testcases_${new Date().toISOString().split("T")[0]}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showStatus("✅ CSV file downloaded (Excel library unavailable)", "success");
}

/* ===================================
   Local Storage Management
   =================================== */
function saveTestCasesToStorage() {
  localStorage.setItem("testCases", JSON.stringify(testCases));
}

function loadTestCasesFromStorage() {
  const stored = localStorage.getItem("testCases");
  if (stored) {
    try {
      testCases = JSON.parse(stored);
      renderTestCases();
      updateExportButton();
    } catch (error) {
      console.error("Error loading test cases:", error);
      testCases = [];
    }
  }
}

/* ===================================
   Utility Functions
   =================================== */
function escapeHtml(text) {
  if (text == null) return "";
  const normalizedText = normalizeStraightQuotes(text);
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return normalizedText.replace(/[&<>"']/g, (m) => map[m]);
}

function normalizeStraightQuotes(text) {
  return String(text ?? "").replace(/[“”]/g, '"');
}

// Alias for backward compatibility
function showNotification(message) {
  showStatus(message, "info");
}

function showStatus(message, type = "info") {
  if (!statusMessage) return;

  statusMessage.textContent = message;
  statusMessage.className = `status-message ${type}`;
  captureStatus.style.display = "block";

  // Auto-hide after 4 seconds
  setTimeout(() => {
    captureStatus.style.display = "none";
  }, 4000);
}

/* ===================================
   Add Animation Styles
   =================================== */
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

/* ===================================
   Initialize on DOM Ready
   =================================== */
console.log("📝 Script loaded, DOM State:", document.readyState);

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    console.log("📌 DOMContentLoaded fired");
    initializeApp();

    // Double-check after a delay
    setTimeout(() => {
      console.log("🔄 Verifying elements exist after 100ms delay...");
      if (!exportBtn) {
        console.warn(
          "⚠️ Export button still not found, attempting manual reinit...",
        );
        initializeDOMElements();
        attachEventListeners();
        updateExportButton();
      }
    }, 100);
  });
} else {
  console.log("📌 Document already loaded, initializing immediately");
  initializeApp();
}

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
  if (theme === "dark") {
    htmlElement.classList.add("dark-theme");
    if (themeToggleBtn) themeToggleBtn.textContent = "☀️";
  } else {
    htmlElement.classList.remove("dark-theme");
    if (themeToggleBtn) themeToggleBtn.textContent = "🌙";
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

  // Create domain icons
  const domainIcons = {
    Banking: "🏦",
    Finance: "💰",
    Insurance: "🛡️",
    "E-commerce": "🛒",
    Healthcare: "🏥",
    HR: "👥",
  };

  // Render domain cards
  domainCardsGrid.innerHTML = Object.entries(domainCounts)
    .map(
      ([domain, count], index) => `
    <button class="domain-card" data-domain="${domain}" title="Filter by ${domain}">
      <div class="domain-card-icon">${domainIcons[domain] || "📋"}</div>
      <div class="domain-card-text">
        <div style="font-size: 14px; font-weight: bold;">${domain}</div>
        <div style="font-size: 11px; opacity: 0.9;">${count} stories</div>
      </div>
    </button>
  `,
    )
    .join("");

  // Add click listeners to domain cards
  document.querySelectorAll(".domain-card").forEach((card) => {
    card.addEventListener("click", () => {
      const domain = card.dataset.domain;
      showStatus(`📌 Filtered by ${domain} domain`, "info");
      // You can add filtering logic here if needed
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
}

/* ===================================
   Custom Chat - Langflow API
   =================================== */
async function sendChatMessage() {
  if (!chatInputEl || !chatMessagesEl) return;
  const message = chatInputEl.value.trim();
  if (!message) return;

  chatInputEl.value = "";
  if (chatSendBtn) chatSendBtn.disabled = true;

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
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    const botText =
      data?.outputs?.[0]?.outputs?.[0]?.results?.message?.text ||
      data?.outputs?.[0]?.outputs?.[0]?.messages?.[0]?.message ||
      data?.outputs?.[0]?.outputs?.[0]?.results?.text ||
      "No response received from Langflow.";

    const loadingEl = document.getElementById(loadingId);
    if (loadingEl) loadingEl.remove();

    appendChatMessage("bot", botText);

    // Parse response DIRECTLY — no DOM scraping, no shadow DOM issues
    detectAndParseTestCases(botText);

  } catch (error) {
    const loadingEl = document.getElementById(loadingId);
    if (loadingEl) loadingEl.remove();
    appendChatMessage(
      "bot",
      `❌ Error connecting to Langflow at http://localhost:7860\n\n${error.message}`,
      "error"
    );
    console.error("Chat API error:", error);
  } finally {
    if (chatSendBtn) chatSendBtn.disabled = false;
    if (chatInputEl) chatInputEl.focus();
  }
}

function appendChatMessage(role, text, extraClass = "", id = "") {
  if (!chatMessagesEl) return;
  // Remove welcome message if present
  const welcome = chatMessagesEl.querySelector(".chat-welcome-msg");
  if (welcome) welcome.remove();

  const div = document.createElement("div");
  div.className = ("chat-message " + role + " " + extraClass).trim();
  if (id) div.id = id;
  div.textContent = text;
  chatMessagesEl.appendChild(div);
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
}

/* ===================================
   Chat Observer - Auto-Detect Test Cases
   =================================== */
function setupChatObserver() {
  // Initial detection for preloaded content
  setTimeout(() => detectAndParseTestCases(), 500);

  // Periodic detection in case content is added slowly
  setInterval(() => detectAndParseTestCases(), 1000);

  // Wait for Langflow chat to be loaded
  const checkChat = setInterval(() => {
    const chatElement = document.querySelector("langflow-chat");
    if (chatElement && chatElement.shadowRoot) {
      clearInterval(checkChat);
      console.log("✨ Langflow chat component detected, observing shadow DOM");
      observeChatMessages();
    }
  }, 500);

  // Fallback: observe for any content changes in chat container
  const chatContainer = document.getElementById("chatContainer");
  if (chatContainer) {
    const observer = new MutationObserver(() => {
      detectAndParseTestCases();
    });

    observer.observe(chatContainer, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    console.log("👁️ Observing chat container for changes");
  }
}

function observeChatMessages() {
  // Try to observe chat shadow DOM for messages
  const chatElement = document.querySelector("langflow-chat");
  if (!chatElement || !chatElement.shadowRoot) return;

  const observer = new MutationObserver(() => {
    console.log("📨 Chat content changed, re-detecting...");
    detectAndParseTestCases();
  });

  observer.observe(chatElement.shadowRoot, {
    childList: true,
    subtree: true,
    characterData: true,
  });
}

function detectAndParseTestCases() {
  const chatContainer = document.getElementById("chatContainer");
  let allText = chatContainer.innerText || chatContainer.textContent || "";

  // Langflow renders chat messages inside a Shadow DOM - must read from there too
  const langflowEl = document.querySelector("langflow-chat");
  if (langflowEl && langflowEl.shadowRoot) {
    allText += "\n" + (langflowEl.shadowRoot.textContent || "");
  }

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
}

function parseMarkdownTable(tableLines) {
  if (tableLines.length < 2) return [];

  try {
    // Get header row (first line)
    const headerLine = tableLines[0];
    const headers = headerLine
      .split("|")
      .map((h) => h.trim())
      .filter((h) => h.length > 0);

    // Expected headers
    const expectedHeaders = [
      "id",
      "test case name",
      "priority",
      "descriptions",
      "pre-requisite",
      "test steps",
      "expected output",
    ];

    // Check if headers match test case format
    const headerMatch = headers.some((h) =>
      expectedHeaders.some((e) => h.toLowerCase().includes(e)),
    );

    if (!headerMatch) return [];

    const parsed = [];
    const seenIds = new Set(); // Track duplicate IDs

    // Parse data rows (skip header and separator rows)
    for (let i = 1; i < tableLines.length; i++) {
      const line = tableLines[i];

      // Skip separator rows (all dashes and pipes)
      if (line.match(/^[\s|:-]*$/)) continue;

      const cells = line
        .split("|")
        .map((c) => c.trim())
        .filter((c) => c.length > 0);

      if (cells.length >= 4) {
        // Minimum required fields: id, name, priority, description
        const id = (cells[0] || "").trim();
        const name = (cells[1] || "").trim();
        const priority = (cells[2] || "Medium").trim();
        const description = (cells[3] || "").trim();

        // Validate required fields not empty
        if (!id || !name || !description) {
          console.warn("Skipping row with empty required fields:", cells);
          continue;
        }

        // Skip duplicate IDs
        if (seenIds.has(id)) {
          console.warn("Skipping duplicate test case ID:", id);
          continue;
        }
        seenIds.add(id);

        // Validate priority value
        const validPriorities = [
          "High",
          "Medium",
          "Low",
          "high",
          "medium",
          "low",
        ];
        const normalizedPriority = validPriorities.includes(priority)
          ? priority.charAt(0).toUpperCase() + priority.slice(1).toLowerCase()
          : "Medium";

        parsed.push({
          id: id,
          name: name,
          priority: normalizedPriority,
          description: description,
          prerequisite: (cells[4] || "").trim(),
          testSteps: (cells[5] || "").trim(),
          expectedOutput: (cells[6] || "").trim(),
        });
      }
    }

    return parsed;
  } catch (error) {
    console.error("Error parsing table:", error);
    return [];
  }
}

function parseTestSteps(testStepsString) {
  // Remove prefix (e.g., "unexpected:", "expected:") if it exists
  let steps = testStepsString.replace(/^[^:]*:\s*/, "");

  // Split by semicolon
  const stepArray = steps
    .split(";")
    .map((step) => step.trim())
    .filter((step) => step.length > 0); // Remove empty strings

  return stepArray;
}

function renderTestCases() {
  if (!testCasesGrid) {
    console.warn("⚠️ Test cases grid not found");
    return;
  }
  if (testCases.length === 0) {
    testCasesGrid.innerHTML =
      '<p class="empty-state">No test cases detected yet. Chat with Langflow to generate test cases.</p>';
    return;
  }

  testCasesGrid.innerHTML = testCases
    .map((testCase, index) => {
      const steps = parseTestSteps(testCase.testSteps);
      const stepsHTML =
        steps.length > 0
          ? `<ol class="test-steps-list">${steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>`
          : `<p>${escapeHtml(testCase.testSteps)}</p>`;

      return `
        <div class="test-case-table-card" data-index="${index}">
          <div class="test-case-table-header">
            <div class="test-case-id-badge">${escapeHtml(testCase.id)}</div>
            <div class="test-case-name-display">
              <div class="test-case-name-display-title">Test Case</div>
              <div class="test-case-name-display-value">${escapeHtml(testCase.name)}</div>
            </div>
            <div class="priority-badge priority-${testCase.priority.toLowerCase()}">
              ${escapeHtml(testCase.priority)}
            </div>
            <button class="remove-btn" onclick="removeTestCase(${index})" title="Remove test case">
              ✕ Remove
            </button>
          </div>
          <table class="test-case-grid-table">
            <tbody>
              <tr>
                <th width="20%">Description</th>
                <td>${escapeHtml(testCase.description)}</td>
              </tr>
              ${
                testCase.prerequisite
                  ? `<tr>
                <th width="20%">Pre-Requisite</th>
                <td>${escapeHtml(testCase.prerequisite)}</td>
              </tr>`
                  : ""
              }
              <tr>
                <th width="20%">Test Steps</th>
                <td>${stepsHTML}</td>
              </tr>
              ${
                testCase.expectedOutput
                  ? `<tr>
                <th width="20%">Expected Output</th>
                <td>${escapeHtml(testCase.expectedOutput)}</td>
              </tr>`
                  : ""
              }
            </tbody>
          </table>
        </div>
      `;
    })
    .join("");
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
    alert("No test cases to export");
    return;
  }

  try {
    // Prepare data for Excel
    const excelData = testCases.map((tc) => {
      const steps = parseTestSteps(tc.testSteps);
      const stepsText =
        steps.length > 0
          ? steps.map((step, i) => `${i + 1}. ${step}`).join("\n")
          : tc.testSteps;

      return {
        Id: tc.id,
        "Test Case Name": tc.name,
        Priority: tc.priority,
        Description: tc.description,
        "Pre-Requisite": tc.prerequisite || "",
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
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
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

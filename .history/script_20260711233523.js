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
   DOM Elements
   =================================== */
const htmlElement = document.documentElement;
const themeToggleBtn = document.getElementById("themeToggle");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const carouselSlides = document.getElementById("carouselSlides");
const carouselIndicators = document.getElementById("carouselIndicators");
const testCasesGrid = document.getElementById("testCasesGrid");
const exportBtn = document.getElementById("exportBtn");
const captureStatus = document.getElementById("captureStatus");
const statusMessage = document.getElementById("statusMessage");

/* ===================================
   Carousel Variables
   =================================== */
let currentSlide = 0;

/* ===================================
   Initialize App
   =================================== */
function initializeApp() {
  loadTheme();
  initializeCarousel();
  attachEventListeners();
  loadTestCasesFromStorage();
  setupChatObserver();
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
    themeToggleBtn.textContent = "☀️";
  } else {
    htmlElement.classList.remove("dark-theme");
    themeToggleBtn.textContent = "🌙";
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
  renderCarouselSlides();
  renderCarouselIndicators();
  updateCarouselPosition();
}

function renderCarouselSlides() {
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
   Event Listeners
   =================================== */
function attachEventListeners() {
  themeToggleBtn.addEventListener("click", toggleTheme);
  prevBtn.addEventListener("click", prevSlide);
  nextBtn.addEventListener("click", nextSlide);
  exportBtn.addEventListener("click", exportToExcel);
}

/* ===================================
   Chat Observer - Auto-Detect Test Cases
   =================================== */
function setupChatObserver() {
  // Wait for Langflow chat to be loaded
  const checkChat = setInterval(() => {
    const chatElement = document.querySelector("langflow-chat");
    if (chatElement && chatElement.shadowRoot) {
      clearInterval(checkChat);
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
  }
}

function observeChatMessages() {
  // Try to observe chat shadow DOM for messages
  const chatElement = document.querySelector("langflow-chat");
  if (!chatElement || !chatElement.shadowRoot) return;

  const observer = new MutationObserver(() => {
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
  const allText = chatContainer.innerText || chatContainer.textContent || "";

  // Look for table format: |cell|cell|cell|
  const tableRegex = /\|[^\n]+\|/gm;
  const matches = allText.match(tableRegex);

  if (matches && matches.length > 0) {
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

    // Parse the first valid table
    for (const table of potentialTables) {
      const parsed = parseMarkdownTable(table);
      if (parsed && parsed.length > 0) {
        testCases = parsed;
        saveTestCasesToStorage();
        renderTestCases();
        updateExportButton();
        showStatus(
          `✅ Auto-detected ${parsed.length} test case(s) from chat`,
          "success",
        );
        return;
      }
    }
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
        // Minimum required fields
        parsed.push({
          id: cells[0] || "",
          name: cells[1] || "",
          priority: cells[2] || "Medium",
          description: cells[3] || "",
          prerequisite: cells[4] || "",
          testSteps: cells[5] || "",
          expectedOutput: cells[6] || "",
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
  if (testCases.length === 0) {
    testCasesContainer.innerHTML =
      '<p class="empty-state">No test cases added yet.</p>';
    return;
  }

  testCasesContainer.innerHTML = testCases
    .map((testCase, index) => {
      const steps = parseTestSteps(testCase.testSteps);
      const stepsHTML =
        steps.length > 0
          ? `<ol class="test-steps-list">${steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>`
          : `<p>${escapeHtml(testCase.testSteps)}</p>`;

      return `
            <div class="test-case-card" data-index="${index}">
                <div class="test-case-card-header">
                    <div class="test-case-id-name">
                        <div class="test-case-id">${escapeHtml(testCase.id)}</div>
                        <div class="test-case-name">${escapeHtml(testCase.name)}</div>
                    </div>
                    <div class="priority-badge priority-${testCase.priority.toLowerCase()}">
                        ${escapeHtml(testCase.priority)}
                    </div>
                </div>
                <div class="test-case-content">
                    <div class="test-case-field">
                        <div class="field-label">Description</div>
                        <div class="field-value">${escapeHtml(testCase.description)}</div>
                    </div>
                    ${
                      testCase.prerequisite
                        ? `
                        <div class="test-case-field">
                            <div class="field-label">Pre-Requisite</div>
                            <div class="field-value">${escapeHtml(testCase.prerequisite)}</div>
                        </div>
                    `
                        : ""
                    }
                    <div class="test-case-field">
                        <div class="field-label">Test Steps</div>
                        <div class="field-value">${stepsHTML}</div>
                    </div>
                    ${
                      testCase.expectedOutput
                        ? `
                        <div class="test-case-field">
                            <div class="field-label">Expected Output</div>
                            <div class="field-value">${escapeHtml(testCase.expectedOutput)}</div>
                        </div>
                    `
                        : ""
                    }
                    <button class="remove-btn" onclick="removeTestCase(${index})">Remove</button>
                </div>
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
    showNotification("Test case removed");
  }
}

function updateExportButton() {
  exportBtn.disabled = testCases.length === 0;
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

    showNotification(`Excel file "${filename}" downloaded successfully!`);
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

function showNotification(message) {
  // Create notification element
  const notification = document.createElement("div");
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #4caf50;
        color: white;
        padding: 16px 24px;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
        max-width: 400px;
    `;
  notification.textContent = message;

  document.body.appendChild(notification);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease";
    setTimeout(() => notification.remove(), 300);
  }, 3000);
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
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp);
} else {
  initializeApp();
}

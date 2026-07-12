# Quick Start Guide - Test Case Generator

## 5-Minute Setup

### 1. Prerequisites ✅

- Langflow running at `http://localhost:7860`
- Web browser (Chrome, Firefox, Safari, Edge)
- Text editor (optional, for customization)

### 2. Launch the App

```bash
# Option A: Open directly
open index.html

# Option B: Use file path
file:///Users/ashutoshsingh/Documents/genai/langflow-tc-generator/index.html

# Option C: Run simple HTTP server
python3 -m http.server 8000
# Then visit: http://localhost:8000
```

### 3. First Steps

1. ✅ You should see: Header, Carousel, Chat, Test Cases panel
2. ✅ Try carousel: Click next/prev buttons or dot indicators
3. ✅ Toggle theme: Click moon/sun icon (top-right)
4. ✅ Chat: Type message to Langflow

### 4. Generate Test Cases

**Ask Langflow (example prompt):**

```
Generate 2 test cases for payment processing in banking domain.
Output as markdown table with columns: Id, Test Case Name, Priority, Descriptions, Pre-Requisite, Test Steps, Expected Output

Format example:
|Id|Test Case Name|Priority|Descriptions|Pre-Requisite|Test Steps|Expected Output|
|TC#01|PaymentProcess|High|Verify card payment|Card is active|user login; enter amount; confirm; payment processes;|Payment successful|
```

### 5. Export Test Cases

1. ✅ Chat receives response with table
2. ✅ App auto-detects and displays on right
3. ✅ Click "Export to Excel" button
4. ✅ `testcases_YYYY-MM-DD.xlsx` downloads
5. ✅ Open in Excel/Sheets

---

## Customization Guide

### Change Langflow Settings

**File**: `index.html`, Line 113-117

```html
<!-- BEFORE -->
<langflow-chat
  host_url="http://localhost:7860"
  flow_id="050f82f5-da50-42a6-bc64-51b0b0dd8fa2"
  api_key="sk-9Z9XycvZ7hVcTJutMkC2srp3dLExg6U18Pzq6aBkaqc"
></langflow-chat>

<!-- AFTER - Update these values -->
<langflow-chat
  host_url="YOUR_LANGFLOW_URL"           <!-- Change this -->
  flow_id="YOUR_FLOW_ID"                 <!-- Change this -->
  api_key="YOUR_API_KEY"                 <!-- Change this -->
></langflow-chat>
```

**Steps**:

1. Open `index.html` in text editor
2. Find `<langflow-chat` element
3. Replace `host_url`, `flow_id`, `api_key`
4. Save file
5. Refresh browser

### Change Colors (Theme)

**File**: `styles.css`, Lines 1-75

```css
/* Light Mode Colors */
:root {
  --accent-color: #007bff; /* Change primary color */
  --success-color: #28a745; /* Change success color */
  --bg-primary: #ffffff; /* Change background */
  --text-primary: #1a1a1a; /* Change text color */
  /* ... more variables ... */
}

/* Dark Mode Colors */
body.dark-theme {
  --accent-color: #66b3ff; /* Dark mode primary */
  /* ... more dark variables ... */
}
```

**Common Changes**:

```css
/* Make accent red instead of blue */
--accent-color: #dc3545;

/* Make dark background darker */
--bg-primary: #0f0f0f;

/* Make text larger */
--font-size-base: 1.1rem;
```

### Add/Remove User Stories

**File**: `script.js`, Lines 2-80

```javascript
const userStories = [
  {
    domain: "Banking",
    title: "Payment Processing",
    description: "Verify if user with valid...",
  },
  // Add more here
  {
    domain: "Custom",
    title: "Your Story Title",
    description: "Your description here",
  },
];
```

**Add new story**:

```javascript
{
  domain: "Healthcare",  // New domain
  title: "Patient Registration",
  description: "Verify patient can register with valid insurance"
}
```

### Change Column Names (For Langflow)

**File**: `script.js`, Line 330-336

```javascript
const expectedHeaders = [
  "id",
  "test case name",
  "priority",
  "descriptions", // Langflow uses this (not "description")
  "pre-requisite",
  "test steps",
  "expected output",
];
```

Update to match your Langflow output column names.

### Modify Table Display Format

**File**: `script.js`, Line 450-490 (`renderTestCases` function)

Change how test cases display:

```javascript
// Add new field display
<tr>
  <th width="20%">Custom Field</th>
  <td>${escapeHtml(testCase.customField)}</td>
</tr>
```

### Change Export Filename Format

**File**: `script.js`, Line 580

```javascript
// BEFORE
const filename = `testcases_${timestamp}.xlsx`;

// AFTER - Add prefix
const filename = `banking_testcases_${timestamp}.xlsx`;
```

---

## Common Issues & Fixes

### Issue: Test Cases Not Appearing

**Symptoms**: Chat works but right panel stays empty

**Fix**:

1. Check Langflow output format: Must use `|cell|cell|` format
2. Open DevTools (F12) > Console tab
3. Look for error messages
4. Verify column names match (case-insensitive)

**Test with sample table**:

```
|Id|Test Case Name|Priority|Descriptions|
|01|Test 1|High|This is a test|
```

### Issue: Export Button Disabled

**Symptoms**: "Export to Excel" button is greyed out

**Fix**:

1. Must have at least 1 test case captured
2. Refresh page and try again
3. Check browser console for errors

### Issue: Theme Not Persisting

**Symptoms**: Dark mode resets on refresh

**Fix**:

1. Check if localStorage enabled (not in private browsing)
2. Open DevTools > Application > Storage > Local Storage
3. Look for "theme" key
4. Clear browser cache and try again

### Issue: Langflow Not Connecting

**Symptoms**: Chat shows error or blank

**Fix**:

1. Verify Langflow running: `http://localhost:7860` accessible
2. Check flow_id and api_key are correct
3. Check CORS enabled on Langflow
4. Check browser console for error messages

---

## Advanced Customization

### Add New Processing Logic

**File**: `script.js`, `parseMarkdownTable` function

Example: Add priority validation:

```javascript
// Add after parsing priority
const validPriorities = ["High", "Medium", "Low"];
if (!validPriorities.includes(priority)) {
  console.warn("Invalid priority:", priority);
  continue;  // Skip this row
}
```

### Add Data Validation

**File**: `script.js`, after cell parsing

```javascript
// Add minimum character checks
if (description.length < 10) {
  console.warn("Description too short");
  continue;
}
```

### Modify Excel Output

**File**: `script.js`, `exportToExcel` function

Add styling:

```javascript
// Make headers bold
worksheet["A1"].font = { bold: true };

// Freeze header row
worksheet["!freeze"] = { xSplit: 0, ySplit: 1 };
```

### Add Logging/Analytics

**File**: `script.js`, `showStatus` function

```javascript
// Log when test cases detected
if (parsed && parsed.length > 0) {
  console.log("Detected test cases:", {
    count: parsed.length,
    timestamp: new Date(),
    ids: parsed.map((tc) => tc.id),
  });
}
```

---

## Deployment Quick Tips

### Local Testing

```bash
# Python
python3 -m http.server 8000

# Node.js
npx http-server

# Then visit: http://localhost:8000
```

### GitHub Pages

```bash
1. Create repo: test-case-generator
2. Push files to main branch
3. Enable GitHub Pages in Settings
4. Visit: https://username.github.io/test-case-generator
```

### Vercel

```bash
1. Push code to GitHub
2. Import repository in Vercel
3. Deploy automatically
```

### Self-Hosted

```bash
1. Copy files to web server
2. Configure Langflow URL
3. Set up HTTPS (recommended)
4. Point domain to server
```

---

## Performance Tips

### Optimize for Large Datasets

- Export frequently (to avoid large localStorage)
- Clear old test cases regularly
- Monitor browser DevTools > Performance tab

### Improve Load Time

- Minify CSS/JS if serving large files
- Use CDN for external libraries
- Lazy load carousel images (if added)

### Browser Optimization

- Clear cache regularly
- Use latest browser version
- Check Extensions don't interfere

---

## Getting Help

### Check Documentation

1. **README.md** - Full documentation
2. **CHECKLIST.md** - Production verification
3. **This file** - Quick start & customization

### Debug Mode

Open browser DevTools (F12):

- **Console**: See error messages
- **Network**: Check API calls
- **Storage**: View localStorage data
- **Elements**: Inspect DOM structure

### Common Console Checks

```javascript
// Check test cases
console.log(JSON.parse(localStorage.getItem("testCases")));

// Check theme
console.log(localStorage.getItem("theme"));

// Check if observer running
console.log("Chat observer active");
```

---

## Keyboard Shortcuts

| Key    | Action                     |
| ------ | -------------------------- |
| Tab    | Navigate buttons/inputs    |
| Enter  | Click button / Submit form |
| Space  | Activate button            |
| Esc    | Close modal (if any)       |
| Ctrl+L | Toggle theme (optional)    |

---

**Ready to use!** 🚀

Start with the **5-Minute Setup** above, then explore customization options as needed.

For detailed information, see [README.md](README.md).
For verification checklist, see [CHECKLIST.md](CHECKLIST.md).

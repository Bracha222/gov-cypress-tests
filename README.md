# Cypress E2E Tests – gov.il / govisit.gov.il

This project contains end-to-end (E2E) tests written in **Cypress**  
for several government websites, as part of an automation assignment.

The tests focus on validating user flows, navigation, and dynamic content loading.

---

##  Covered Test Scenarios

### 1. Header Search (gov.il)
- Verifies that search input is functional
- Ensures search triggers navigation or results loading

### 2. Services Page (gov.il)
- Loops through services
- Validates that required components are loaded correctly

### 3. Appointment Flow (govisit.gov.il)
- Iterates over **appointment services**
- Clicks the appointment button for each service
- Verifies that the URL changes (navigation to login / appointment flow)

> The test re-queries DOM elements between iterations to avoid stale elements
> due to page navigation.

### 4. Banner Response Manipulation
- Intercepts API response
- Replaces `mainBanner` response data
- Verifies UI renders updated banner content

---

## 🛠 Tech Stack
- Cypress
- JavaScript
- Node.js

---

## ▶️ How to Run the Tests

```bash
npm install
npx cypress open

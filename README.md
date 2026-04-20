# 🚀 Restful Booker Automation Framework

[![Playwright](https://img.shields.io/badge/Playwright-v1.40+-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Jenkins](https://img.shields.io/badge/Jenkins-CI/CD-D24939?logo=jenkins&logoColor=white)](https://www.jenkins.io/)
[![MySQL](https://img.shields.io/badge/MySQL-Validation-4479A1?logo=mysql&logoColor=white)](https://www.mysql.com/)

An **Enterprise-Grade** end-to-end automation framework designed to validate the entire lifecycle of a booking management system. This framework integrates **UI, API, and Database** layers to ensure 100% data consistency and reliability.

---

## 🏗️ Architecture Overview

The framework follows a modular **Service Object Model (SOM)** combined with the **Page Object Model (POM)** for maximum reusability and scalability.

```mermaid
graph TD
    subgraph "Test Suite"
        E2E[E2E Lifecycle Tests]
        API_Tests[API Component Tests]
        DB_Tests[DB Validation Tests]
    end

    subgraph "Core Layers"
        API[API Service Layer]
        UI[UI Page Objects]
        DB[Database Utility Layer]
    end

    subgraph "Infrastructure"
        ENV[.env Configuration]
        FIX[Playwright Fixtures]
        REP[Allure Reports]
    end

    E2E --> API
    E2E --> DB
    E2E --> UI
    API --> ENV
    UI --> FIX
    REP --> E2E
```

---

## 🔥 Key Features

*   **Hybrid Testing**: Single test flows that bridge API creation, DB insertion, and UI validation.
*   **Dynamic Data**: Utilizes custom utilities and faker-like logic for unique test data.
*   **Resilient Execution**: Implements smart wait strategies, retries, and parallel execution.
*   **Advanced Reporting**: Detailed Allure reports with screenshots and video recordings on failure.
*   **CI/CD Integrated**: Jenkins-ready via `Jenkinsfile` for automated nightly runs.

---

## 🧪 Testing Strategy

The framework employs a "Triple-Check" strategy:
1.  **API Layer**: Creates and modifies bookings via RESTful endpoints.
2.  **DB Layer**: Directly queries the MySQL database to verify persistence and schema integrity.
3.  **UI Layer**: Validates that the state change is reflected accurately in the browser.

---

## 🚀 Quick Start

### 1. Prerequisites
- Node.js v18+
- MySQL Server
- Playwright Browsers

### 2. Installation
```bash
git clone https://github.com/yourusername/restful-booker-framework.git
cd restful-booker-framework
npm install
```

### 3. Configuration
Create a `.env` file in the root directory:
```env
BASE_URL=https://automationintesting.online
API_URL=https://restful-booker.herokuapp.com
DB_HOST=localhost
DB_USER=root
DB_PASS=yourpassword
DB_NAME=booking_db
```

### 4. Running Tests
| Command | Description |
| :--- | :--- |
| `npm run test:dev` | Run all tests in headless mode |
| `npx playwright test --ui` | Open Playwright UI Runner |
| `npm run report` | Generate and open Allure report |

---

## 📊 CI/CD & Reporting
This project is configured for **Jenkins**. The `Jenkinsfile` handles:
1. Environment setup and dependency installation.
2. Parallel test execution.
3. Allure report generation and archival.

---

Designed with ❤️ for the SDET Community.

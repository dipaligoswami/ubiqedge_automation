# SolarMonitor IIoT – QA Automation Assignment

**Author:** Dipali Goswami  
**Assignment:** Ubiqedge – QA Automation Engineer  
**Framework:** Playwright with TypeScript

## 1. Overview

This document describes the QA automation implementation developed for the SolarMonitor IIoT Platform.

The objective of this assignment is to automate critical application workflows, validate authentication and role-based access control, identify functional defects, and integrate automated test execution with GitHub Actions.

For application setup, database configuration, and Docker instructions, refer to the original [README.md](./README.md).

## 2. Technology Stack

- Playwright
- TypeScript
- Node.js
- Page Object Model (POM)
- Custom Playwright Fixtures
- Git and GitHub
- GitHub Actions
- Docker and Docker Compose
- Chromium
- Playwright HTML Reporter

## 3. Automation Framework Structure

```text
ubiqedge_automation/
├── .github/
│   └── workflows/
│       └── ci.yml
├── Views/
│   ├── pages/
│   │   └── login.page.ts
│   ├── fixtures/
│   │   └── auth.fixture.ts
│   └── test-data/
│       └── users.ts
├── tests/
│   ├── auth.setup.ts
│   ├── login_logout.spec.ts
│   ├── acknowledge.spec.ts
│   ├── alerts.spec.ts
│   ├── dashboard.spec.ts
│   ├── plants.spec.ts
│   └── reports.spec.ts
├── playwright.config.ts
├── package.json
├── package-lock.json
├── .gitignore
├── BUG_REPORT.md
├── README.md
└── README_Dipali.md
```

## 4. Framework Design and Implementation

### Page Object Model (POM)

The Page Object Model is implemented for the login page to maintain reusable locators and authentication methods separately from test scripts.

This improves code reusability, readability, and maintainability.

### Custom Fixtures

Custom Playwright fixtures provide authenticated browser pages for both application roles:

- `viewerPage`
- `actionTakerPage`

Each role uses its corresponding authenticated browser context.

### Authentication State Management

The authentication setup authenticates both roles and generates reusable storage state files.

```text
playwright/.auth/viewer.json
playwright/.auth/actiontaker.json
```

These authentication states reduce repeated login operations during test execution.

Generated authentication files are excluded from Git tracking.

### Centralized Test Data

User credentials and invalid login test data are maintained separately in `Views/test-data/users.ts`.

### Playwright Configuration

The configuration manages:

- Base URL
- Browser projects
- Authentication setup dependencies
- Test execution settings
- Retries
- HTML reporting
- Failure screenshots
- Execution traces

## 5. Automated Test Coverage

| Module               | Automated Scenario                             |
| -------------------- | ---------------------------------------------- |
| Authentication Setup | Authenticate as Viewer                         |
| Authentication Setup | Authenticate as Action Taker                   |
| Authentication       | Verify Viewer login and logout                 |
| Authentication       | Verify Action Taker login and logout           |
| Authentication       | Verify login with invalid credentials          |
| Authorization        | Verify unauthorized access without login       |
| Session Management   | Verify session invalidation after logout       |
| RBAC                 | Verify Viewer cannot acknowledge alerts        |
| Alerts               | Exercise alert acknowledgement as Action Taker |
| Alerts               | Verify alert severity filter                   |
| Dashboard            | Verify Viewer can access Fleet Dashboard       |
| Solar Plants         | Verify plant search functionality              |
| Solar Plants         | Verify user can view plant details             |
| Energy Reports       | Verify daily energy report generation          |
| Energy Reports       | Verify energy report granularity               |

**Total: 15 automated tests, including two authentication setup tests.**

The implemented suite covers critical application workflows, positive and negative authentication scenarios, role-based UI restrictions, navigation, and functional validations.

## 6. Prerequisites

- Node.js 22
- npm
- Git
- Docker Desktop
- Docker Compose

For non-Docker application setup, refer to the original README.md.

## 7. Installation and Setup

Clone the repository:

```bash
git clone https://github.com/dipaligoswami/ubiqedge_automation.git
cd ubiqedge_automation
```

Start the application:

```bash
docker compose up -d --build
```

Verify container status:

```bash
docker compose ps
```

Application URL:

http://localhost:8080

Install automation dependencies:

```bash
npm ci
```

Install Playwright browser:

```bash
npx playwright install chromium
```

For Linux environments:

```bash
npx playwright install --with-deps chromium
```

## 8. Test Execution

Ensure the application is running before executing the tests.

### Run All Tests in Headless Mode

```bash
npx playwright test
```

### Run All Tests in Headed Mode

```bash
npx playwright test --headed
```

### Run Specific Test Files

```bash
npx playwright test tests/login_logout.spec.ts
npx playwright test tests/acknowledge.spec.ts
npx playwright test tests/alerts.spec.ts
npx playwright test tests/dashboard.spec.ts
npx playwright test tests/plants.spec.ts
npx playwright test tests/reports.spec.ts
```

### Run a Specific Test Case

```bash
npx playwright test -g "Verify login with invalid credentials"
```

### Run in Playwright UI Mode

```bash
npx playwright test --ui
```

### Run in Debug Mode

```bash
npx playwright test --debug
```

## 9. Test Reporting

The framework uses Playwright HTML reporting and captures screenshots and traces for failure analysis.

To open the HTML report:

```bash
npx playwright show-report
```

Generated artifacts:

```text
playwright-report/
test-results/
```

To inspect a trace:

```bash
npx playwright show-trace path/to/trace.zip
```

Generated reports, test results, and authentication state files are excluded from Git tracking.

## 10. CI/CD Integration

GitHub Actions is configured to execute the automation suite in a Linux environment.

Workflow configuration:

`.github/workflows/ci.yml`

The workflow includes:

1. Repository checkout.
2. Node.js environment setup.
3. Application build and startup using Docker Compose.
4. Application readiness verification.
5. Automation dependency installation.
6. Playwright browser installation.
7. Headless test execution.
8. Report and failure artifact upload steps.
9. Application container cleanup.

GitHub Actions execution history:

https://github.com/dipaligoswami/ubiqedge_automation/actions

## 11. Test Execution Summary

### GitHub Actions – Run #7

| Metric      | Result                 |
| ----------- | ---------------------- |
| Total tests | 15                     |
| Passed      | 13                     |
| Failed      | 2                      |
| Pass rate   | 86.67%                 |
| Browser     | Chromium               |
| Environment | GitHub Actions – Linux |

### GitHub Actions – Run #8

The CI workflow successfully started the application and executed the automation suite.

The Viewer authorization defect was marked as a known expected failure in the updated test implementation.

The severity filter test continued to report an unexpected failure. Therefore, the overall CI pipeline remains unsuccessful.

Refer to GitHub Actions for the latest execution results.

## 12. Identified Application Defect

### BUG-001: Alert Acknowledge Button Enabled for Viewer Role

| Field          | Details                   |
| -------------- | ------------------------- |
| Severity       | High (proposed)           |
| Module         | Alerts Management         |
| Category       | Role-Based Access Control |
| Status         | Open                      |
| Test Reference | tests/acknowledge.spec.ts |
| Affected Role  | Viewer                    |

**Expected Behaviour:**

The Viewer role should have read-only access. Alert acknowledgement controls should be disabled or hidden.

**Observed Behaviour:**

The Acknowledge button is enabled for the Viewer role on the Dust Storm Warning alert.

The issue was reproduced consistently during automated execution.

Actual unauthorized state modification and backend authorization require further verification.

For detailed defect information, refer to [BUG_REPORT.md](./BUG_REPORT.md).

## 13. Known Test Execution Limitation

The alert acknowledgement workflow modifies the application database state.

During repeated local execution, all ten alerts were resolved, leaving no active alerts available for severity filter validation.

This creates a test data dependency between the acknowledgement and severity filter scenarios.

The latest CI severity filter failure requires further investigation to confirm its exact root cause.

This issue is not classified as a confirmed application defect.

For local execution against a fresh disposable database:

```bash
docker compose down -v
docker compose up -d --build
```

Note: The `-v` option removes database volumes and their stored data. Use it only in the disposable assignment environment.

## 14. Future Improvements

- Improve test data isolation and cleanup.
- Extend Page Object Model coverage across all modules.
- Add API-level authorization validation.
- Strengthen post-action assertions.
- Extend negative and boundary test coverage.
- Improve CI execution reliability.
- Extend cross-browser testing.

## 15. Author

**Dipali Goswami**

QA Engineer | Software Testing & Automation

GitHub: https://github.com/dipaligoswami

---

Developed as part of the Ubiqedge QA Automation Engineer assignment.

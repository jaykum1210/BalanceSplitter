# BalanceSplitter

<p align="center">
  <img src="Assets/Logos/Name-And-Icon.png" alt="BalanceSplitter Logo" width="320">
</p>

<p align="center">
  <strong>Making Shared Expenses Simple, Clear, and Transparent.</strong>
</p>

<p align="center">
  A group expense management application that helps people split bills, track shared expenses, manage balances, and settle payments effortlessly.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-21-orange?logo=openjdk" alt="Java 21">
  <img src="https://img.shields.io/badge/Spring%20Boot-Planned-6DB33F?logo=springboot" alt="Spring Boot">
  <img src="https://img.shields.io/badge/MySQL-Planned-4479A1?logo=mysql" alt="MySQL">
  <img src="https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JavaScript-orange" alt="Frontend">
  <img src="https://img.shields.io/badge/Status-In%20Development-yellow" alt="In Development">
  <img src="https://img.shields.io/badge/License-Not%20Specified-lightgrey" alt="License not specified">
</p>

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [How It Works](#how-it-works)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
- [Security](#security)
- [Installation and Setup](#installation-and-setup)
- [Implementation Status](#implementation-status)
- [Future Development](#future-development)
- [Contributing](#contributing)
- [Author and Contact](#author-and-contact)
- [License](#license)

---

## Overview

BalanceSplitter is a group expense management application designed to simplify the way people share expenses and manage repayments.

When friends travel together, roommates share household expenses, or colleagues organize events, keeping track of who paid, who owes money, and how much everyone should contribute can become complicated.

BalanceSplitter aims to solve this problem by bringing expense management, bill splitting, balance tracking, and settlements together in one platform.

### The Problem

Managing shared expenses manually often leads to:

- Confusion about who paid for an expense.
- Difficulty calculating individual contributions.
- Unclear outstanding balances.
- Complicated repayment calculations.
- Scattered expense records and payment discussions.
- Difficulty tracking group spending over time.

### The Solution

BalanceSplitter provides a centralized platform where users can:

- Create groups and invite members.
- Add and manage shared expenses.
- Split bills using different methods.
- Automatically calculate individual shares.
- Track who owes whom.
- Simplify outstanding debts.
- Record full and partial settlements.
- Monitor spending through dashboards and analytics.
- Communicate and collaborate with group members.

### Who Can Use It?

| Use Case |                           Example                            |
|----------|--------------------------------------------------------------|
| Trips    | Share hotel, food, transportation, and travel expenses.      |
| Homes    | Manage rent, groceries, electricity, and household bills.    |
| Friends  | Split restaurant bills, outings, and entertainment expenses. |
| Couples  | Track shared purchases and personal contributions.           |
| Offices  | Manage team lunches, events, and shared expenses.            |

## Project at a Glance

| Category           |                    Details                     |
|--------------------|------------------------------------------------|
| Project Name       | BalanceSplitter                                |
| Project Type       | Group Expense Management Application           |
| Primary Purpose    | Simplifying shared expenses and bill splitting |
| Frontend           | HTML, CSS, JavaScript, Bootstrap               |
| Backend            | Java, Spring Boot                              |
| Database           | MySQL                                          |
| Architecture       | Modular, layered architecture                  |
| User Interface     | Responsive design with Light and Dark themes   |
| Development Status | In Development                                 |

### What Makes BalanceSplitter Useful?

- Simplified Expense Sharing – Manage expenses within groups.
- Flexible Bill Splitting – Divide expenses using different splitting methods.
- Transparent Balances – Understand who owes whom.
- Easy Settlements – Keep track of payments between group members.
- Interactive Interface – Explore expense calculations through interactive UI elements.

---

## Key Features

The following describes the planned application functionality. Features already documented in the frontend are identified separately in the [Implementation Status](#implementation-status) section.

### 1. Authentication and Account Management

- Registration using email or mobile number.
- Login using email/mobile number and password.
- Google OAuth sign-in.
- Email and mobile OTP verification.
- Automatic username generation and custom usernames.
- Forgot password and email-based password reset.
- Two-factor authentication.
- Remember Me functionality.
- Password strength indicator.
- User profile management and profile pictures.
- Change password and mobile number verification.
- Account deactivation, deletion, and personal data download.
- Active device and session management.
- Login attempt limiting and security notifications.

### 2. Group Management and Collaboration

- Create, edit, and archive groups.
- Group profile pictures and descriptions.
- Group types: Trip, Home, Office, and Couple.
- Invite members through email, mobile number, or shareable links.
- Group owner and group-admin permissions.
- Transfer ownership and manage members.
- Join approval system.
- Group spending limits and alerts.
- Group activity feed and timeline.
- Group leaderboard and member spending statistics.
- Read-only shareable group expense reports.

### 3. Expense Management

- Add, edit, and delete expenses.
- Built-in and custom expense categories.
- Expense notes, tags, and comments.
- Attach multiple receipt images.
- Search, filter, sort, and paginate expenses.
- Recurring expenses and expense templates.
- Save expenses as drafts.
- Duplicate and favorite expenses.
- Pin important expenses.
- Expense approval workflow.
- Expense history and change tracking.
- CSV export of group expenses.

### 4. Multiple Expense-Splitting Methods

BalanceSplitter is designed to support seven different expense-splitting methods.

| Method               |                      Description                       |
|----------------------|--------------------------------------------------------|
| Equal Split          | Divides an expense equally among selected members.     |
| Unequal Split        | Allows different contributions for different members.  |
| Percentage Split     | Divides expenses using percentage contributions.       |
| Share-Based Split    | Calculates contributions according to assigned shares. |
| Exact Amount Split   | Assigns a specific amount to each member.              |
| Split by Item        | Divides an expense according to individual items.      |
| Custom Split         | Supports customized splitting rules.                   |

Additional functionality:

- Select participating members.
- Automatic share calculations.
- Split preview before confirmation.
- Total amount validation.
- Rounding difference handling.
- Reusable split presets.
- Automatic balance recalculation after expense changes.

### 5. Automatic Balances and Debt Simplification

- Automatic calculation of individual balances.
- Real-time balance updates.
- Personal share per group.
- Cross-group balance dashboard.
- Total amount owed and total amount to receive.
- Net balance calculation.
- Friend-wise balance tracking.
- Lifetime total paid.
- Who-owes-whom visualization.
- Debt simplification algorithm.
- Optimized settlement suggestions.
- Balance history timeline.

### 6. Settlements and Repayments

- Record full and partial payments.
- Mark debts as paid.
- Bulk settlement functionality.
- Mutual payment confirmation.
- Settlement history with timestamps.
- Payment notes and proof attachments.
- Remaining balance tracking.
- Duplicate settlement prevention.
- Disputed payment handling.
- Automatic balance recalculation.
- In-app settlement reminders.
- Export settlement reports.

### 7. Group Chat and Real-Time Communication

- Real-time group messaging.
- Typing indicators and message timestamps.
- Member mentions.
- Message and mention notifications.
- Share expense details in conversations.
- Expense-added and settlement activity messages.
- Real-time updates without refreshing the page.
- Group-specific communication controls.

### 8. Dashboard and Financial Analytics

Personal Dashboard

- Total owed and total to receive.
- Net balance.
- Lifetime total paid.
- Group-wise spending summary.
- Recent expenses and settlements.

Spending Analytics

- Category-wise spending breakdown.
- Monthly spending trends.
- Weekly and yearly summaries.
- Month-over-month comparisons.
- Spending heatmaps.
- Group leaderboards.
- Biggest spender statistics.
- Expense frequency analysis.
- Average monthly spending.
- Spending anomaly alerts.

Budget Management

- Monthly category budgets.
- Budget progress tracking.
- Spending alerts.
- Savings suggestions.
- Personal financial insights.

Trip Mode

- Total trip expenses.
- Daily spending analytics.
- Category-wise spending.
- Shared budget progress.
- Remaining trip budget.
- Final trip spending summary.

### 9. Notifications and Reminders

- Instant in-app notifications.
- Real-time notification badges.
- Read/unread notification status.
- Browser push notifications.
- Email notifications.
- Expense and settlement alerts.
- Group invitations and join requests.
- Chat and mention notifications.
- Daily digests and weekly summaries.
- Group-specific notification muting.
- Payment confirmation and dispute notifications.

### 10. Data Export and Reports

Export personal and group financial information.

Supported planned formats:

- CSV
- PDF
- Excel-compatible XLSX

Exportable information includes:

- Personal expenses.
- Group expenses.
- Settlement history.
- Spending analytics.
- Group reports.
- Complete personal account data.

A custom export workflow is planned to allow users to select the format, data type, group, date range, and required fields before downloading.

### 11. Administration and Platform Management

- Platform administration dashboard.
- User search and management.
- Suspend and reactivate accounts.
- Group moderation.
- Reported content management.
- Platform activity monitoring.
- System audit logs.
- Email template management.
- Application announcements.
- Feature toggle management.
- Role-based access control.
- Security and system monitoring.

Platform administration remains separate from group ownership and group-specific permissions.

### 12. Advanced Features

- Scheduled recurring expense generation.
- Multi-currency support and conversion.
- OCR receipt scanning.
- AI-based expense categorization.
- AI spending insights.
- AI budget recommendations.
- Fraud and abnormal expense detection.
- Smart debt simplification.
- Transparent expense change history.
- Before-and-after expense tracking.
- PWA and offline support.
- Inactive group summary popup.

---

## How It Works

BalanceSplitter follows a straightforward expense-management workflow.

<details>
<summary><strong>Step 1: Create an Account</strong></summary>

Register using an email address or mobile number and access the application.

The planned authentication system includes OTP verification and secure account management.
</details>

<details>
<summary><strong>Step 2: Create a Group</strong></summary>

Create a group for a trip, home, office, or any shared activity.

Invite members and manage group permissions.
</details>

<details>
<summary><strong>Step 3: Add an Expense</strong></summary>

Enter the expense title, amount, category, participating members, and receipt attachments.
</details>

<details>
<summary><strong>Step 4: Split the Expense</strong></summary>

Choose a suitable splitting method, such as Equal, Unequal, Percentage, Shares, Exact Amount, Item-Based, or Custom Split.

Review the calculated contributions before confirming.
</details>

<details>
<summary><strong>Step 5: Track Balances</strong></summary>

View individual contributions, outstanding amounts, and who owes whom.
</details>

<details>
<summary><strong>Step 6: Settle Payments</strong></summary>

Record full or partial repayments and maintain a transparent settlement history.
</details>

<details>
<summary><strong>Step 7: Analyze Spending</strong></summary>

Explore dashboards, group summaries, spending trends, and financial reports.
</details>

---

## Technology Stack

The following represents the intended full-stack technology stack, not a claim that every technology is already integrated.

### Frontend

| Technology      |                            Purpose                           |
|-----------------|--------------------------------------------------------------|
| HTML5           | Structures application pages.                                |
| CSS3            | Handles styling, layouts, animations, and responsive design. |
| JavaScript ES6+ | Implements interactive functionality.                        |
| Bootstrap 5     | Provides responsive UI components and layouts.               |
| Thymeleaf       | Optional server-side HTML rendering.                         |
| Fetch API       | Communicates with backend REST APIs.                         |
| JSON            | Exchanges data between frontend and backend.                 |
| PWA             | Supports planned installable and offline functionality.      |

### Backend

| Technology        |                         Purpose                        |
|-------------------|--------------------------------------------------------|
| Java 21           | Main backend programming language.                     | 
| Spring Boot       | Builds and manages backend services.                   |
| Spring MVC        | Handles web requests and controllers.                  |
| Spring Web        | Provides REST API functionality.                       |
| Spring Data JPA   | Simplifies database operations.                        |
| Hibernate         | Maps Java objects to database tables.                  |
| Bean Validation   | Validates incoming application data.                   |
| Lombok            | Reduces repetitive Java code.                          |
| Maven             | Manages dependencies and builds.                       |
| REST APIs         | Connects frontend functionality with backend services. |
| OpenAPI / Swagger | Documents and explores APIs.                           |

### Database

| Technology |                      Purpose                     |
|------------|--------------------------------------------------|
| MySQL      | Stores users, groups, expenses, and settlements. |
| SQL        | Handles database queries and operations.         |
| JDBC       | Provides database connectivity fundamentals.     |
| JPA        | Manages object-relational persistence.           |

### Authentication and Security

| Technology      |                       Purpose                       |
|-----------------|-----------------------------------------------------|
| Spring Security | Handles authentication and authorization.           |
| RBAC            | Controls access according to roles and permissions. |
| JWT             | Supports token-based authentication.                |
| BCrypt          | Securely hashes passwords.                          |
| Google OAuth    | Supports Google sign-in.                            |
| CORS / CSRF     | Supports web application security controls.         |

### Real-Time Communication and Email

| Technology       |                   Purpose                   |
|------------------|---------------------------------------------|
| Spring WebSocket | Enables real-time communication.            |
| STOMP            | Handles structured WebSocket messaging.     |
| Spring Mail      | Sends verification and notification emails. |
| Jakarta Mail     | Provides email functionality.               |

### Files, Testing, and Development Tools

| Technology      |                 Purpose                 |
|-----------------|-----------------------------------------|
| Apache PDFBox   | Generates PDF reports.                  |
| Jackson         | Handles JSON serialization.             |
| ZipOutputStream | Creates ZIP archives.                   |
| JUnit 5         | Supports automated testing.             |
| Mockito         | Mocks dependencies during testing.      |
| Postman         | Tests REST APIs.                        |
| IntelliJ IDEA   | Java development environment.           |
| MySQL Workbench | Database management.                    |
| Git & GitHub    | Version control and repository hosting. |
| SLF4J / Logback | Application logging.                    |

---

## Project Structure

The currently documented frontend directory structure is:

```text
BalanceSplitter/
│
├── Assets/
│   └── Logos/
│       ├── barcode.gif
│       ├── Icon.png
│       ├── Name-And-Icon.png
│       └── Name-Icon.png
│
├── CSS/
│   ├── Base/
│   │   ├── Borders.css
│   │   ├── Layout.css
│   │   ├── Reset.css
│   │   ├── Spacing.css
│   │   └── Typography.css
│   │
│   ├── Components/
│   │   ├── BackToTop.css
│   │   ├── Badges.css
│   │   ├── Buttons.css
│   │   ├── Eyebrow.css
│   │   ├── Reveal.css
│   │   ├── ScrollBar.css
│   │   └── ToggleButton.css
│   │
│   ├── Layout/
│   │   ├── PublicFooter.css
│   │   └── PublicNavbar.css
│   │
│   ├── Pages/
│   │   ├── Auth/
│   │   │   └── Auth.css
│   │   └── LandingPage.css
│   │
│   └── Themes/
│       ├── DarkTheme.css
│       └── LightTheme.css
│
├── Html/
│   ├── Auth/
│   │   └── Auth.html
│   └── PublicPages/
│       └── LandingPage.html
│
├── JS/
│   ├── Components/
│   │   ├── BackToTop.js
│   │   ├── Reveal.js
│   │   ├── ScrollBar.js
│   │   └── ThemeToggle.js
│   │
│   ├── Layout/
│   │   ├── PublicFooter.js
│   │   └── PublicNavbar.js
│   │
│   └── Pages/
│       ├── Auth/
│       │   └── Auth.js
│       └── LandingPage.js
│
└── README.md
```

### Directory Responsibilities

| Directory         |            Responsibility            |
|-------------------|--------------------------------------|
| `Assets/`         | Stores logos and visual resources.   |
| `Html/`           | Contains page structure.             |
| `CSS/Base/`       | Defines global styling foundations.  |
| `CSS/Components/` | Styles reusable UI components.       |
| `CSS/Layout/`     | Styles shared navigation and footer. |
| `CSS/Pages/`      | Contains page-specific styling.      |
| `CSS/Themes/`     | Defines light and dark themes.       |
| `JS/Components/`  | Implements reusable interactions.    |
| `JS/Layout/`      | Handles shared layout functionality. |
| `JS/Pages/`       | Implements page-specific logic.      |

---

## Architecture

BalanceSplitter follows a modular, layered architecture that separates the user interface, application logic, and data management.

### Frontend Architecture

The frontend is divided into four main responsibilities:

- HTML: Defines page structure and content.
- CSS: Handles global styling, themes, components, and layouts.
- JavaScript: Controls interactive elements and page-specific behavior.
- Assets: Stores reusable visual resources.

### Intended Full-Stack Architecture

```text
                 BALANCESPLITTER
                        |
               +--------+--------+
               |                 |
            Frontend           Backend
               |                 |
        HTML / CSS / JS      Spring Boot
               |                 |
           Fetch API        +----+----+
               |            |         |
               |       Controllers  Security
               |            |
               +------> Services
                            |
                       Repositories
                            |
                     Spring Data JPA
                            |
                         Hibernate
                            |
                          MySQL
```

### Main Backend Layers

| Layer      |                     Responsibility                    |
|------------|-------------------------------------------------------|
| Controller | Receives HTTP requests and returns responses.         |
| Service    | Contains business logic and expense calculations.     |
| Repository | Handles database operations.                          |
| Entity     | Represents database records.                          |
| DTO        | Transfers structured data between application layers. |
| Security   | Manages authentication and access permissions.        |

> The backend architecture is the intended design. Its actual implementation and package structure have not yet been verified.

---

## Security

Security is an important part of the planned BalanceSplitter architecture.

The application is intended to incorporate the following security measures:

- Spring Security for authentication and authorization.
- Role-Based Access Control for permissions.
- JWT-based authentication.
- BCrypt password hashing.
- Google OAuth integration.
- Email and mobile OTP verification.
- Login attempt limiting.
- Session timeout.
- CORS configuration.
- CSRF protection where applicable.
- Input validation.
- SQL injection prevention.
- Secure file upload and download handling.
- Security alerts and audit logging.
- HTTPS communication.

---

## Installation and Setup

### Prerequisites

The intended development environment includes:

- Java 21
- Maven
- MySQL
- IntelliJ IDEA
- Visual Studio Code
- Git
- Modern web browser
- Postman

### 1. Clone the Repository

```bash
git clone https://github.com/jaykum1210/BalanceSplitter.git
```

### 2. Open the Project

```bash
cd BalanceSplitter
```

Open the project directory in Visual Studio Code or IntelliJ IDEA.

### 3. Run the Current Frontend

Open the landing page:

```text
Html/PublicPages/LandingPage.html
```

You can open it directly in a browser or use the VS Code Live Server extension.

The authentication page is located at:

```text
Html/Auth/Auth.html
```

### 4. Backend Setup

The backend setup instructions are not yet available because the backend source files and Maven configuration have not been supplied.

### 5. Database Configuration

MySQL is the intended database. The actual schema, database name, and connection configuration are not yet documented.

### 6. Testing

A dedicated automated testing framework and test execution commands have not yet been verified.

---

## Implementation Status

BalanceSplitter has a broader planned feature scope than its currently documented frontend implementation.

|                  Component                  |    Status    |
|---------------------------------------------|--------------|
| Landing page                                | Documented   |
| Public navigation and footer                | Documented   |
| Login and Sign Up interface                 | Documented   |
| Authentication panel transitions            | Documented   |
| Password visibility toggle                  | Documented   |
| Theme switching                             | Documented   |
| Theme persistence                           | Documented   |
| Scroll reveal animations                    | Documented   |
| Back-to-top functionality                   | Documented   |
| Interactive expense-splitting demonstration | Documented   |
| Feature showcase tabs                       | Documented   |
| Debt auto-netting demonstration             | Documented   |
| Live chat preview                           | Documented   |
| Analytics chart demonstrations              | Documented   |
| Backend authentication                      | Not verified |
| Google OAuth                                | Not verified |
| OTP verification                            | Not verified |
| MySQL integration                           | Not verified |
| Group management                            | Not verified |
| Persistent expense management               | Not verified |
| Automatic backend balance calculations      | Not verified |
| Settlement processing                       | Not verified |
| Real-time group chat                        | Not verified |
| Notifications                               | Not verified |
| Financial analytics from stored data        | Not verified |
| PDF and XLSX exports                        | Not verified |
| Platform administration                     | Not verified |
| AI integrations                             | Not verified |
| Automated tests                             | Not verified |

Note: Documented frontend demonstrations should not be confused with completed backend functionality. Features marked as not verified require source-code inspection before being described as implemented.

---

## Future Development

The planned development roadmap includes:

| Phase   |                       Focus Area                       |
|---------|--------------------------------------------------------|
| Phase 1 | Complete frontend pages and responsive UI.             |
| Phase 2 | Develop Spring Boot backend and REST APIs.             |
| Phase 3 | Integrate MySQL and implement authentication.          |
| Phase 4 | Develop group management and expense operations.       |
| Phase 5 | Implement splitting algorithms and automatic balances. |
| Phase 6 | Develop settlements and debt simplification.           |
| Phase 7 | Add real-time communication and notifications.         |
| Phase 8 | Build analytics, reports, and exports.                 |
| Phase 9 | Implement advanced automation and integrations.        |

---

## Contributing

Contributions, suggestions, and improvements are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a new branch for your changes.
3. Make your changes.
4. Test your changes.
5. Submit a Pull Request with a clear description.

```bash
git checkout -b feature/your-feature-name
git add .
git commit -m "Add your feature description"
git push origin feature/your-feature-name
```

---

## Author and Contact

Jay Kumawat

- GitHub: [@jaykum1210](https://github.com/jaykum1210)
- Project Repository: [BalanceSplitter](https://github.com/jaykum1210/BalanceSplitter)

For questions, suggestions, or contributions, feel free to open an issue in the repository.

---

## License

A license has not yet been specified for this project.

Until a license is added to the repository, permissions for redistribution, modification, and commercial use should not be assumed.

---

<p align="center">
  <strong>BalanceSplitter</strong>
  <br>
  Making Shared Expenses Simple, Clear, and Transparent.
</p>
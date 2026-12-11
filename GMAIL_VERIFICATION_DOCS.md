# Gmail OTP Email Verification System — Complete Documentation

> **Official Sender:** `buildwithsanthosh.s.dev@gmail.com`  
> **Target Recipients:** Real client inboxes (`@gmail.com` or custom domains)  
> **Security Protocol:** TLS / SSL Encrypted Google SMTP + Cryptographic OTP Verification  
> **Current Version:** Production v2.0  

---

## 1. Executive Summary & Architecture

The Gmail OTP Verification System provides end-to-end identity authentication on the portfolio website. When a prospective client enters their email address into the consultation modal or the verification portal, a unique, cryptographically secure 6-digit OTP code is generated on the backend and dispatched directly to their Gmail inbox.

Once the client enters the 6-digit code on the website, the backend verifies the code in real time, marks the email as verified, and unlocks prioritized consultation submission.

```mermaid
sequenceDiagram
    autonumber
    actor Client as Client / User
    participant Frontend as React Frontend (EmailVerificationBadge)
    participant Backend as Node.js Backend (/api/send-otp)
    participant Store as In-Memory OTP Store
    participant Google as Google SMTP (smtp.gmail.com:465)
    actor Inbox as Client Gmail Inbox

    Client->>Frontend: Enters Gmail address
    Client->>Frontend: Clicks "Send OTP to Gmail"
    Frontend->>Backend: POST /api/send-otp { email }
    Backend->>Backend: RFC Syntax, Typo & Anti-Spam Check
    Backend->>Backend: crypto.randomInt(100000, 999999)
    Backend->>Store: Save OTP (5-min TTL, 60s cooldown)
    Backend->>Google: Deliver email via buildwithsanthosh.s.dev@gmail.com
    Google->>Inbox: Delivers official branded OTP email
    Backend-->>Frontend: HTTP 200 { success: true, expiresAt }
    Frontend->>Client: Shows Google Material 3 OTP Drawer (G - [ ][ ][ ][ ][ ][ ])
    Client->>Inbox: Reads 6-digit OTP code
    Client->>Frontend: Enters 6-digit code
    Frontend->>Backend: POST /api/verify-otp { email, otp }
    Backend->>Store: Validate code & expiry
    Store-->>Backend: Valid ✓ (Delete OTP immediately to prevent replay)
    Backend-->>Frontend: HTTP 200 { success: true }
    Frontend->>Client: Shows Green Celebration Modal + Verified Badge ✓
```

---

## 2. Dual-Mode Delivery Architecture

The system is engineered with a **dual-mode delivery architecture** so verification never fails:

| Feature | Automated Background Delivery (Default) | 1-Click Direct Dispatch Fallback |
| :--- | :--- | :--- |
| **How It Works** | Backend server connects to `smtp.gmail.com:465` and delivers the email silently in < 1 second. | Generates a pre-composed direct Gmail compose link from `buildwithsanthosh.s.dev@gmail.com`. |
| **Requirement** | 16-character Google App Password in `.env` (`SMTP_PASS`). | None — works instantly if you are signed into your Gmail account in your browser. |
| **User Experience** | Seamless, invisible delivery directly to client inbox. | 1-click button inside modal opens pre-filled compose tab with recipient, subject, and OTP code. |
| **Failover** | If port 465 times out, automatically retries on port 587 STARTTLS. | Available whenever automated SMTP credentials are not yet configured. |

---

## 3. How to Configure the Google App Password (30 Seconds)

To enable 100% automated background email delivery from `buildwithsanthosh.s.dev@gmail.com`:

### Step 1: Open Google App Passwords
1. Sign in to your Google Account: **`buildwithsanthosh.s.dev@gmail.com`**.
2. Go to **[Google Account Security](https://myaccount.google.com/security)**.
3. Make sure **2-Step Verification** is turned **ON** (Google requires 2-Step Verification before allowing App Passwords).
4. Go directly to **[Google App Passwords](https://myaccount.google.com/apppasswords)**.

### Step 2: Generate the 16-Character Password
1. In the **App name** field, type: `Portfolio OTP`.
2. Click **Create**.
3. Google will display a 16-character code in a yellow box (e.g., `abcd efgh ijkl mnop`).
4. Copy this code.

### Step 3: Paste into `.env`
Open [portfolio-app/.env](file:///c:/Users/USER/OneDrive/Documents/portfoliyo/portfoliyo/portfolio-app/.env) and set `SMTP_PASS`:

```env
# ==============================================================================
# Gmail SMTP Configuration for buildwithsanthosh.s.dev@gmail.com
# ==============================================================================
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=buildwithsanthosh.s.dev@gmail.com
SMTP_PASS=abcdefghijklmnop
EMAIL_FROM="Santhosh S" <buildwithsanthosh.s.dev@gmail.com>
```

> [!TIP]
> You can paste the password with or without spaces. The backend automatically strips all spaces before connecting to Google SMTP.

---

## 4. Complete Codebase Map & File References

| File Path | Purpose | Key Responsibilities |
| :--- | :--- | :--- |
| [portfolio-app/.env](file:///c:/Users/USER/OneDrive/Documents/portfoliyo/portfoliyo/portfolio-app/.env) | Backend Secrets | Holds `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM`. Never exposed to frontend bundles. |
| [portfolio-app/server/otpStore.js](file:///c:/Users/USER/OneDrive/Documents/portfoliyo/portfoliyo/portfolio-app/server/otpStore.js) | In-Memory Security Engine | `generateOtp()`, `saveOtp()`, `verifyOtp()`, `checkCanSendOtp()`. Enforces 5-min TTL, 60s cooldown, max 6/hr rate limits. |
| [portfolio-app/server/emailTransporter.js](file:///c:/Users/USER/OneDrive/Documents/portfoliyo/portfoliyo/portfolio-app/server/emailTransporter.js) | Email Dispatch Engine | Creates Nodemailer transport on port 465 SSL with automatic 587 STARTTLS failover. Renders high-contrast HTML & plaintext email templates. |
| [portfolio-app/server/otpController.js](file:///c:/Users/USER/OneDrive/Documents/portfoliyo/portfoliyo/portfolio-app/server/otpController.js) | API Route Handlers | Handles `POST /api/send-otp`, `POST /api/verify-otp`, `GET /api/otp-health`. |
| [portfolio-app/vite.config.js](file:///c:/Users/USER/OneDrive/Documents/portfoliyo/portfoliyo/portfolio-app/vite.config.js) | Dev Middleware Plugin | Houses `otpApiPlugin()` which intercepts `/api/*` during `npm run dev` and passes requests to `otpController.js`. |
| [portfolio-app/server/index.js](file:///c:/Users/USER/OneDrive/Documents/portfoliyo/portfoliyo/portfolio-app/server/index.js) | Standalone Express Server | Production backend on port 5000 with CORS and JSON body parser. Run via `npm run server`. |
| [portfolio-app/src/utils/emailVerification.js](file:///c:/Users/USER/OneDrive/Documents/portfoliyo/portfoliyo/portfolio-app/src/utils/emailVerification.js) | Frontend Utility Suite | Email syntax validation (RFC-5322), typo auto-detection, disposable burner detection, localStorage persistence. |
| [portfolio-app/src/components/EmailVerificationBadge.jsx](file:///c:/Users/USER/OneDrive/Documents/portfoliyo/portfoliyo/portfolio-app/src/components/EmailVerificationBadge.jsx) | Modal & UI Component | Clean Google Material 3 design, 6-digit individual numeric boxes, shake animation on wrong code, green success modal. |
| [portfolio-app/src/components/EmailVerificationBadge.css](file:///c:/Users/USER/OneDrive/Documents/portfoliyo/portfoliyo/portfolio-app/src/components/EmailVerificationBadge.css) | Component Styling | White card styling (`#ffffff`), Google color palette (`#4285F4`, `#34A853`, `#FBBC05`, `#EA4335`), keyframes animations. |
| [portfolio-app/src/pages/EmailVerificationPage.jsx](file:///c:/Users/USER/OneDrive/Documents/portfoliyo/portfoliyo/portfolio-app/src/pages/EmailVerificationPage.jsx) | Standalone Verification Page | Dedicated audit & verification tool accessible at `/verification`. |
| [portfolio-app/server/testEndpoints.js](file:///c:/Users/USER/OneDrive/Documents/portfoliyo/portfoliyo/portfolio-app/server/testEndpoints.js) | Automated Test Suite | 16 comprehensive unit tests validating generation, expiration, anti-replay, rate limiting, and RFC syntax. |

---

## 5. Backend API Endpoints Reference

### 5.1 Send Verification OTP
* **Endpoint:** `POST /api/send-otp`
* **Content-Type:** `application/json`

**Request Body:**
```json
{
  "email": "client@gmail.com"
}
```

**Success Response (HTTP 200):**
```json
{
  "success": true,
  "email": "client@gmail.com",
  "requiresConfig": false,
  "senderEmail": "buildwithsanthosh.s.dev@gmail.com",
  "gmailComposeUrl": "https://mail.google.com/mail/?authuser=buildwithsanthosh.s.dev%40gmail.com&view=cm&...",
  "message": "6-digit verification code sent from buildwithsanthosh.s.dev@gmail.com to client@gmail.com. Please check your Gmail inbox.",
  "expiresAt": 1732525500000,
  "expiryMinutes": 5,
  "cooldownSeconds": 60
}
```

**Rate Limit / Cooldown Response (HTTP 429):**
```json
{
  "success": false,
  "error": "Please wait 45 seconds before requesting another verification code.",
  "secondsRemaining": 45
}
```

---

### 5.2 Verify OTP Code
* **Endpoint:** `POST /api/verify-otp`
* **Content-Type:** `application/json`

**Request Body:**
```json
{
  "email": "client@gmail.com",
  "otp": "849201"
}
```

**Success Response (HTTP 200):**
```json
{
  "success": true,
  "email": "client@gmail.com",
  "message": "Email address verified successfully!"
}
```

**Error Response (HTTP 400 - Wrong Code):**
```json
{
  "success": false,
  "error": "Incorrect 6-digit verification code. Please check your Gmail inbox and try again."
}
```

---

### 5.3 Health Check
* **Endpoint:** `GET /api/otp-health`

**Success Response (HTTP 200):**
```json
{
  "status": "ok",
  "service": "Gmail OTP Backend Service",
  "emailConfigured": true,
  "smtpHost": "smtp.gmail.com",
  "smtpUser": "bui***@gmail.com"
}
```

---

## 6. Security & Anti-Abuse Specifications

```
+--------------------------------------------------------------------------------+
|                          OTP SECURITY SPECIFICATIONS                           |
+--------------------------------------------------------------------------------+
| 1. Code Entropy       | 6 decimal digits: 100,000 to 999,999 (1,000,000 space)  |
| 2. PRNG Algorithm     | Node.js crypto.randomInt() (CSPRNG cryptographically)  |
| 3. Code Expiration    | Exactly 5 minutes (300,000 milliseconds)               |
| 4. Resend Cooldown    | 60-second cooldown between dispatch requests            |
| 5. Hourly Velocity    | Maximum 6 OTP dispatches per email per hour            |
| 6. Brute Force Lock   | Maximum 5 wrong attempts before OTP is invalidated      |
| 7. Replay Protection  | OTP deleted from memory immediately upon first success |
| 8. Secret Isolation   | SMTP passwords never leak to client bundle/window      |
+--------------------------------------------------------------------------------+
```

---

## 7. Email Template Design

Emails dispatched by the system adhere to Google's strict deliverability and responsive rendering guidelines:

- **Sender Display:** `Santhosh S <buildwithsanthosh.s.dev@gmail.com>`
- **Subject:** `Your Verification Code: 123456`
- **Headers:** High priority (`X-Priority: 1`, `Importance: High`)
- **Body Styling:** Clean card design on `#f8f9fa` canvas with `#1a73e8` Google Blue accents
- **Code Display:** 38px monospace bold typography with 8px letter-spacing for effortless legibility on mobile devices
- **Plain Text Alternative:** Automatically attached multipart plaintext version ensuring zero spam filtering flags

---

## 8. Verification & Running Instructions

### Running in Development
```powershell
cd portfolio-app
npm run dev
```
The Vite development server runs on `http://localhost:5173` with the `otpApiPlugin` middleware active.

### Running Automated Test Suite
```powershell
cd portfolio-app
node server/testEndpoints.js
```
Expected output:
```
--- Test Results: 16 Passed, 0 Failed ---
```

### Running Production Build
```powershell
cd portfolio-app
npm run build
npm run server
```
Runs the Express production server on `http://localhost:5000`.

---

## 9. Frequently Asked Questions (FAQ)

**Q: Why was the OTP not reaching the client's inbox before?**  
**A:** In `.env`, `SMTP_PASS` was blank. Google SMTP requires authentication with a 16-character Google App Password. Without this password, Google's mail servers reject the email.

**Q: Can I test sending right now without waiting for the App Password?**  
**A:** Yes! The verification modal now includes an instant **"Send OTP from buildwithsanthosh (1-Click)"** button. When clicked, it opens a pre-composed Gmail tab with the client's address, subject, and 6-digit OTP already typed and ready to send.

**Q: What happens if a client types the wrong number?**  
**A:** The digit boxes shake with a CSS animation, display a red border, and a clear Google warning banner appears reading: *"Incorrect OTP Code. Please verify the code in your Gmail inbox and try again."*

**Q: Does the system work with corporate domain emails (e.g. `@company.com`)?**  
**A:** Yes. The system dispatches OTPs to any valid email address regardless of provider (Google, Microsoft 365, Proton, custom domain).

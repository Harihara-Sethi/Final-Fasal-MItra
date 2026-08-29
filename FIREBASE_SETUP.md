# 🚀 How to Setup Firebase Authentication & Firestore for Fasal Mitra

Your application is already configured with your live Firebase keys (`fasalmitra-f3090`). Follow these 2 quick setup steps in your Firebase Console to enable live account creation, password authentication, and profile saving:

---

## 1️⃣ Step 1: Enable Email/Password Authentication in Firebase Console

1. Open the [Firebase Console](https://console.firebase.google.com/project/fasalmitra-f3090/authentication).
2. Click **Build** -> **Authentication** in the left navigation menu.
3. Click **Get Started** (if opening for the first time).
4. Click on the **Sign-in method** tab.
5. Click **Email/Password** under Native Providers.
6. Toggle **Enable** (keep Email link disabled) and click **Save**.

> 💡 **Why Email/Password?**  
> Fasal Mitra maps your farmer's 10-digit mobile number automatically to an internal secure authentication identifier (`<phone>@fasalmitra.app`), allowing farmers to sign up and log in using their **10-digit Mobile Number + Password**.

---

## 2️⃣ Step 2: Configure Firestore Database Rules

1. Open [Firestore Database in Firebase Console](https://console.firebase.google.com/project/fasalmitra-f3090/firestore).
2. Go to the **Rules** tab.
3. For development, ensure the rules allow read/write access:
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} {
         allow read, write: if true;
       }
     }
   }
   ```
4. Click **Publish**.

---

## 🔑 Summary of Live Firebase Environment (`.env.local`)

Your live configuration is saved in `.env.local` & `.env`:

```env
VITE_FIREBASE_API_KEY=AIzaSyBubSAPt5f8ysMCbETk8Bt-6izS4ZOGt2A
VITE_FIREBASE_AUTH_DOMAIN=fasalmitra-f3090.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=fasalmitra-f3090
VITE_FIREBASE_STORAGE_BUCKET=fasalmitra-f3090.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=778063357619
VITE_FIREBASE_APP_ID=1:778063357619:web:8b038bad5b19a1bcd7b2c6
```

---

## 🎨 Logo & Favicon Assets

- **Favicon**: Served live from `/fasal-mitra-logo.png` & `/favicon.png`.
- **Brand Logo**: Uses `src/assets/fasal-mitra-logo.png` across all app shell navigation headers.

---

## 📱 Firebase Phone (OTP) Authentication Setup Steps

To enable real SMS/OTP authentication using Firebase Phone Auth in production, follow these steps:

### 1. Enable Phone Auth in Firebase Console
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Select your project: `fasal-officer` (or your corresponding farmer project).
3. In the left sidebar, click **Build** -> **Authentication**.
4. Go to the **Sign-in method** tab.
5. Under **Additional providers**, click **Phone** and toggle **Enable**.
6. (Optional) Under **Phone numbers for testing**, you can add mock numbers (e.g. `+91 9999999999` with code `123456`) for local testing.
7. Click **Save**.

### 2. Configure Firebase Recaptcha Verifier in Code
Firebase requires a ReCAPTCHA verifier to prevent spam before sending SMS.
```typescript
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";

const auth = getAuth();
const recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
  size: 'invisible',
  callback: (response) => {
    // reCAPTCHA solved, allow signInWithPhoneNumber.
  }
});
```

### 3. Trigger SMS Verification Code
```typescript
const phoneNumber = "+91" + raw10DigitPhone;
signInWithPhoneNumber(auth, phoneNumber, recaptchaVerifier)
  .then((confirmationResult) => {
    // Save confirmationResult to state
    window.confirmationResult = confirmationResult;
  }).catch((error) => {
    console.error("SMS dispatch failed:", error);
  });
```

### 4. Verify Entered OTP Code
```typescript
const code = "123456"; // 6-digit entered by farmer
window.confirmationResult.confirm(code)
  .then((result) => {
    const user = result.user;
    console.log("Farmer authenticated successfully!", user.uid);
  }).catch((error) => {
    console.error("Incorrect OTP code entered.");
  });
```

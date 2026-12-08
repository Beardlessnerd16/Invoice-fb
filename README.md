# Private Invoice Tracker (Firebase, free Spark plan)

Stack: Firebase Hosting + Authentication (email/password) + Firestore. No credit card needed.
Works on laptop and mobile browsers. Only your account can read or write data.

## One-time setup (about 10 minutes)

### 1. Create the project
1. Go to https://console.firebase.google.com and sign in with a PERSONAL Google account.
2. Add project -> name it (e.g. my-invoices) -> turn Google Analytics OFF -> Create.

### 2. Turn on Authentication
1. Build -> Authentication -> Get started -> Sign-in method -> Email/Password -> Enable -> Save.
2. Users tab -> Add user -> enter your email and a strong password.
3. Copy the new user's "User UID" shown in the table.

### 3. Create the database
1. Build -> Firestore Database -> Create database -> Production mode -> choose a region (e.g. asia-south1 Mumbai) -> Enable.
2. Rules tab -> paste the contents of firestore.rules, replace PASTE_YOUR_UID_HERE with your UID -> Publish.

### 4. Get the web config
1. Project settings (gear icon) -> General -> Your apps -> Web (</>) -> register app (no Hosting yet).
2. Copy the firebaseConfig values into the top of index.html (apiKey, authDomain, projectId, appId).
   (These keys are not secrets. The rules and login protect your data.)

### 5. Deploy to Hosting
Install Node.js, then in this folder:

    npm install -g firebase-tools
    firebase login
    firebase init     # choose Hosting + Firestore, pick your project, keep existing files, public dir ".", single-page app: No
    firebase deploy

(If firebase init asks to overwrite firebase.json, firestore.rules or index.html, answer No.)
Your app is live at https://YOUR_PROJECT_ID.web.app

### 6. Use it
Open the URL on laptop and phone, sign in.

**Install as an app (PWA)**
- Android (Chrome): open the URL -> menu (three dots) -> "Install app" (or "Add to Home screen"). It opens full screen with its own icon.
- iPhone (Safari): Share -> Add to Home Screen.
- Laptop (Chrome/Edge): click the install icon at the right of the address bar.

**Offline**: the app shell and your last-loaded invoices are cached. Without internet you can still open it and view data; entries you add offline sync when you are back online. You must have signed in online at least once.

**After you change the code**: bump CACHE in sw.js (e.g. invoice-shell-v2) before `firebase deploy` so phones pick up the update.

## Extra security (recommended)
- Authentication -> Settings -> User actions: turn OFF "Enable create (sign-up)" so nobody can register.
- Keep the UID rule in firestore.rules. It blocks every other account even if one existed.

## Free-tier limits (Spark)
Firestore: 1 GiB storage, 50k reads and 20k writes per day. Hosting: 10 GB storage, 360 MB/day transfer. Far above personal invoice use.

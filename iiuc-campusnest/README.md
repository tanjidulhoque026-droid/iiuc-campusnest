# CampusNest (CSE-2340 · Mini Project 5–6: Campus Workspace)

**CampusNest** is a React SPA where students sign in with their institutional email (`@ac.bd`, including subdomains such as `student@iiuc.ac.bd`) and manage private notes stored in Firebase Firestore.

## Features
- Landing page, login, registration, protected dashboard and notes pages, 404 fallback
- Firebase Email/Password auth; **only `@ac.bd` emails** can register or sign in
- **Email verification** sent on registration; unverified users cannot enter the workspace
- Auth state persists across refresh (no flash sign-out; loading state while Firebase restores the session)
- Protected routes `/dashboard` and `/notes`; sign-out blocks private pages
- Notes CRUD in a single Firestore collection `notes` (`title`, `content`, `userId`, `createdAt`); users only see/modify their own
- ShadCN/ui components: Button, Card, Input/Textarea/Label, Dialog, Table, Alert
- Responsive layout, active-link highlighting, mobile menu, clear feedback messages

## Routes
| Path | Access | Purpose |
|---|---|---|
| `/` | Public | Landing page |
| `/login` | Public | Login |
| `/register` | Public | Registration |
| `/dashboard` | Protected | Overview |
| `/notes` | Protected | Notes management |
| `*` | Public | Not-found page |

## Installation
```bash
npm install
cp .env.example .env    # then fill in your Firebase values
npm run dev
```

## Environment variables
Copy `.env.example` to `.env` and fill in the values from Firebase Console → Project settings → Your apps → Web app. The real `.env` is git-ignored — never commit it or include it in the ZIP.

## Firebase configuration
1. Create a project at https://console.firebase.google.com and add a **Web app**.
2. **Authentication → Sign-in method → Email/Password → Enable.**
3. **Firestore Database → Create database** (production mode).
4. **Authentication → Settings → Authorized domains:** add your deployed domain.
5. (Optional) customise the verification email template under Authentication → Templates.

## Firestore rules
Rules live in `firestore.rules`. They require: signed-in user, `email_verified == true`, email in `@ac.bd` domain, and `userId == request.auth.uid` for read/update/delete (and on create). Only the four allowed fields are accepted. Publish them via Firebase Console → Firestore → Rules (paste the file), or:
```bash
npm i -g firebase-tools
firebase login
firebase use --add
firebase deploy --only firestore:rules
```

## Deployment
**Firebase Hosting**
```bash
npm run build
firebase deploy --only hosting
```
**Vercel / Netlify:** import the GitHub repo, add the six `VITE_FIREBASE_*` variables in the project settings, build command `npm run build`, output `dist`. SPA rewrites are included (`vercel.json`, `public/_redirects`) so routes work on refresh.

## Test checklist (on the live site)
1. Register with a non-`@ac.bd` email → rejected
2. Register with an `@ac.bd` email → verification email received
3. Login before verifying → blocked with resend option
4. Verify, login → dashboard
5. Refresh on `/notes` → stays signed in
6. Create / edit / delete a note
7. Sign out → `/dashboard` and `/notes` redirect to login

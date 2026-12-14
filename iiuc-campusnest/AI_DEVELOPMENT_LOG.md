# AI-Assisted Development Log

> Fill in the placeholders in your own words before submitting — you must be able to explain all code.

**Task understanding:** Extend the Secure Login Portal & Notes app into CampusNest, a campus workspace SPA (React + Vite + ShadCN/ui + React Router) with Firebase Auth (institutional email + verification) and Firestore notes with security rules.

**AI assistance used:** Claude generated the initial project structure, components, auth context and Firestore rules. I reviewed each file and ran it myself.

**Implementation decisions:**
- Single `notes` collection with `userId` ownership; queries filtered by `userId` and sorted client-side (avoids a composite index).
- `AuthContext` with `onAuthStateChanged` + loading state so refresh does not sign out valid users.
- Registration signs the user out until the email is verified.
- Domain check done in the UI and again in Firestore rules.

**Testing performed:** _(list what you tested on the deployed site: register, verify, login, refresh, CRUD, sign-out, rule denial)_

**One error investigated and fixed:** _(describe a real error you hit, how you diagnosed it and the fix — e.g. an auth/unauthorized-domain error fixed by adding the Vercel domain in Firebase authorized domains)_

**Personal reflection:** _(what you learned about Firebase auth, security rules and React routing)_

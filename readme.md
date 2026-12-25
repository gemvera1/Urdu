# 🌻 WordGarden — Urdu Vocabulary & Spaced Repetition

A single-page app for learning Urdu high-frequency words with a garden metaphor,
spaced repetition, chapter reading, and parent tools.

## Running

Serve the folder over HTTP (any static server works):

```bash
npx serve .        # or: python3 -m http.server

## Turning on sign-in (parent, one time)

1. At console.firebase.google.com create a project (the free Spark plan is enough).
2. Build > Authentication > Get started > Sign-in method. Enable **Google** and **Email/Password**.
   Optional: **Microsoft** (needs an app registration in Microsoft Entra) and **Apple**
   (needs a paid Apple Developer account). Remove a button you will not use from `js/ui/login.js`.
3. Authentication > Settings > Authorized domains: add your web host, for example `yourname.github.io`.
4. Build > Firestore Database > Create database (production mode). In **Rules**, paste
   the contents of `firestore.rules` and press Publish.
5. Project settings > Your apps > Web (`</>`). Copy `apiKey`, `authDomain`, `projectId`
   and `appId` into `js/firebase-config.js`.
6. Upload the whole folder to your web host. Sign-in does not work from a file opened directly.
7. Sign in **first on the device that has his progress**, and use the same method everywhere.
8. Then turn off Authentication > Settings > User actions > **Enable create (sign-up)**,
   so strangers cannot make accounts.

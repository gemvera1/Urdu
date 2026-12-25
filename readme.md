# 🌻 WordGarden — Urdu Vocabulary & Spaced Repetition

A single-page app for learning Urdu high-frequency words with a garden metaphor,
spaced repetition, chapter reading, and parent tools.

## Running

Serve the folder over HTTP (any static server works):

```bash
npx serve .        # or: python3 -m http.server

## Turning on sign-in (parent, one time)

1. At console.firebase.google.com create a project (the free Spark plan is enough).
2. Build > Authentication > Get started > enable **Email/Password**.
3. Authentication > Users > Add user. Email: `hamdaan@wordgarden.example`. Pick a password
   of 6+ characters and write it down: this made-up address cannot receive a reset email.
4. Authentication > Settings > User actions: turn off **Enable create (sign-up)**.
5. Build > Firestore Database > Create database (production mode). In **Rules**, paste
   the contents of `firestore.rules` and press Publish.
6. Project settings > Your apps > Web (`</>`). Copy `apiKey`, `authDomain`, `projectId`
   and `appId` into `js/firebase-config.js`.
7. Upload the whole folder to your web host (for example GitHub Pages).

He signs in with username `hamdaan`. Sign in **first on the device that has his progress**.

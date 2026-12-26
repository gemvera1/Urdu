# 🌻 WordGarden — Urdu Vocabulary & Spaced Repetition

A single-page app for learning Urdu high-frequency words with a garden metaphor,
spaced repetition, chapter reading, and parent tools.

## Running

Serve the folder over HTTP (any static server works):

```bash
npx serve .        # or: python3 -m http.server
```

## Updating the stylesheet

The site includes the compiled Tailwind stylesheet. After changing utility classes in the HTML or JavaScript, run this command from the site folder:

```bash
npx --yes tailwindcss@3.4.17 -i css/tailwind-input.css -c tailwind.config.cjs -o css/tailwind.css --minify
```

## Urdu audio

Tap a word in a reading, or tap the speaker in practice. Built-in lessons use
packaged MP3 audio and do not require a browser speech voice. Keep the audio
folder beside index.html when uploading the website.

Words and story lines use the same female synthetic narrator from
[Nawa](https://github.com/mwzkhalil/nawa-tts). Some isolated words can still
sound different from the way they are pronounced in a sentence. Use the line
button to hear the word in context.

For edited or custom lessons, the site uses a browser Urdu voice when there
is no matching MP3. To add an MP3, place it in the audio folder and associate
its relative path with the text in js/urdu-recordings.js.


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

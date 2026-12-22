# JavaWithVicky — Interview Studio
Learn. Practise. Crack Your Interview.

This standalone export contains the same frontend and initial interview question bank as the published Interview Studio. It contains 107 unique model answers grouped across 14 interview sections from your supplied PDF, coding practice, company and topic filters, bookmarks, mastery tracking, timed mock interviews, review history and an editable question manager.

## Run on Windows
1. Extract the ZIP to D:\JavaWithVicky-Interview-Studio.
2. Double-click **start-local.cmd**. If Node.js or Python 3 is installed, it runs a local server on port 8080; otherwise it opens the static HTML page directly.
3. Open http://localhost:8080 in Chrome or Edge when the server is running.
4. Press Ctrl+C to stop the server.

### Run from Command Prompt
With Node.js 18+ installed:
```cmd
cd /d D:\JavaWithVicky-Interview-Studio
node serve.mjs
```
No npm install is required. Alternatively, run `npm start`.

If Node.js installation is failing but Python 3 is installed:
```cmd
cd /d D:\JavaWithVicky-Interview-Studio
py -3 -m http.server 8080 --bind 127.0.0.1
```

If neither is installed, open index.html directly in a modern browser for a basic static preview. File-URL local storage may vary by browser, so localhost or GitHub Pages is recommended for durable browser-local progress. Do not use Python's development server for public hosting.

## Deploy on GitHub Pages
1. Create an empty repository, e.g. **javawithvicky-interview-studio**. On GitHub Free, use a public repository for Pages. The source and built-in question bank will be publicly visible. Do not publish private interview notes or backup files.
2. Open CMD in the extracted folder:
```cmd
cd /d D:\JavaWithVicky-Interview-Studio
git init
git add .
git commit -m "JavaWithVicky interview portal"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/javawithvicky-interview-studio.git
git push -u origin main
```
Replace YOUR_USERNAME with your own GitHub username. Use GitHub's normal sign-in or Git credential flow if prompted. Avoid embedding a password or token in a URL.
3. In the repository, go to Settings > Pages > Build and deployment.
4. Select Deploy from a branch, choose main and / (root), then click Save. The index.html file must be at the repository root.
5. Wait for publication and use the HTTPS URL shown by GitHub, normally:
https://YOUR_USERNAME.github.io/javawithvicky-interview-studio/

You can also upload files directly with GitHub's Add file > Upload files option. Include .nojekyll (if hidden, create an empty file with that name in GitHub). Keep index.html, app.js, data.js and style.css together.

Documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Manage questions and migrate backups
Use Manage questions > Add question to add a new company, question, answer, topic and optional code. Edit answers or hide originals; restore them if needed.
The hosted version, local version and GitHub Pages origin have separate browser storage. To move your existing custom questions and progress, go to Manage questions > Export backup on the original site, then Manage questions > Import backup on the new site. Import replaces local progress; export first if you need to preserve it.
All default questions are in data.js, which you can edit in VS Code. Browser-only changes do not change data.js and do not alter the public question bank for other visitors. For public default updates you must edit and push data.js or build a shared backend; never commit private backups.
Each browser stores its own answers and history. Clear site data only after exporting a backup.

## Technical details
- Vanilla HTML, CSS and JavaScript; no Java runtime, React build, Spring Boot, database, or API key needed.
- This is a separate frontend-only export of the latest PDF-based website, not the previous React/Spring Boot full-stack project.
- Mock scoring uses local keyword coverage and is not a live AI service. Code examples are reference snippets; no Java compiler runs in the browser.
- Company names and question groupings are from the PDF, not independently verified company interview reports.
- The portable export does not include the original PDF, user custom data, ChatGPT hosting metadata, or any credentials.
- In the hosted version the sign-in/access policy was provided by ChatGPT Sites; the standalone files have no app-level login. Treat GitHub Pages as public if deployed publicly.

## Verify
With Node.js installed, execute:
```cmd
npm test
```
Checks the initial bank and required frontend files. The export copies the verified published frontend unchanged. Windows launcher and a real GitHub Pages deployment have not been executed in the creation environment.

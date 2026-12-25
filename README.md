# Astha Paika | Robotics & Software

The entire site is in public/. No build, database, npm install or API key is required.

## Deploy
Extract the archive. From the folder containing vercel.json, run `npx vercel --prod` with Node.js installed. Sign in and follow the prompts. Choose the current folder as the project root.

Alternatively push this folder including public/ and vercel.json to GitHub. Import the repository at https://vercel.com/new and use Other as the framework preset. Leave the build command empty and use public as the output directory.

## Preview locally
Run `python -m http.server 8000 --directory public` from this folder and visit http://localhost:8000/.

## Edit
- public/index.html contains the main page and navigation.
- public/collection.js contains project details and links. Keep the row order when editing as some demos rely on indices.
- public/catalog.js controls search, featured projects and the cursor.
- public/app.js handles the terminal, assistant, contact info and project details.
- public/studio.js and public/scene.js control the studio and library.
- Keep public/icons/ and all image names intact. Keep the Three.js license.

Before public launch, review the contact email, academic details and standalone demos. Hosting here does not carry over ChatGPT sign-in protection.
"# personal_portfolio" 
"# personal_portfolio" 

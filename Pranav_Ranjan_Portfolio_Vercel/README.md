# Pranav Ranjan — Developer Portfolio
Static HTML, CSS, JavaScript. The assets in public/ include the original portrait, downloadable resume, and local fonts.

## Deploy using Vercel CLI
1. Extract the ZIP, open this folder in VS Code, and open the terminal here.
2. If Node.js is installed, run:
   ```powershell
   npx vercel login
   npx vercel --prod
   ```
3. Choose your own Vercel account, create a project, and select this folder. The output directory is `public`; no build or install step is required.
4. Vercel prints your production URL at the end.

## Deploy from GitHub (optional)
Create a repository, upload the contents of this project folder, then import it from https://vercel.com/new. Set Framework Preset to Other, Root Directory to the folder containing vercel.json (normally the repository root), and Output Directory to public. Leave build/install commands empty. Deploy.

The uploaded photo and resume/contact information will be visible to website visitors if the Vercel deployment is public. Review the content before sharing the URL.

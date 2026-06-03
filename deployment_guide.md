# Deployment Guide: Render.com

This guide provides step-by-step instructions to deploy your wedding landing page to **Render.com**. 

Because this is a static website (HTML, CSS, and JS), it is free to host on Render and will automatically update whenever you push changes.

---

## Step 1: Push the Code to GitHub

Render deploys static sites directly from a Git repository. To host your files on GitHub:

1. Open your terminal (e.g., PowerShell or Git Bash) on your computer.
2. Navigate to your project folder:
   ```bash
   cd d:\Studys\11_Personal\winwin
   ```
3. Initialize a Git repository and commit your files:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Wedding Landing Page"
   ```
4. Create a new **public** or **private** repository on [GitHub](https://github.com/new).
5. Link your local repository to GitHub and push:
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

---

## Step 2: Deploy on Render.com

Once your code is on GitHub, you can deploy it to Render in a few clicks:

1. Log in to [Render Dashboard](https://dashboard.render.com/).
2. Click the **New +** button in the top right corner and select **Static Site**.
3. Under **Connect a repository**, select your GitHub account and click **Connect** next to your wedding landing page repository.
4. Fill in the configuration details:
   - **Name**: `wedding-landing-page` (this will determine your free URL, e.g. `wedding-landing-page.onrender.com`)
   - **Branch**: `main`
   - **Build Command**: *Leave blank* (since it is a pure static site, no build is needed)
   - **Publish Directory**: `.` (or leave blank)
5. Click **Deploy Static Site** at the bottom of the page.

Render will build and host your site within a few seconds. You will see a live URL at the top of your Render dashboard console once it changes to **Live**!

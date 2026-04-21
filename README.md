# Practical 5: Complete CI/CD Workflow (Jenkins + GitHub)

This project demonstrates a full CI/CD flow for a simple web page application:
- Build with Vite
- Code quality check with ESLint
- Unit and DOM tests with Vitest
- CI/CD on GitHub Actions
- CI/CD on Jenkins (including deployment stage)

## 1. Prerequisites

Install the following tools:
- Git
- Node.js 20+
- npm 10+
- Jenkins installed directly on your machine (Windows/Linux) or on another VM/server
- GitHub account and repository

Check versions:

```powershell
node --version
npm --version
git --version
javac -version
```

## 2. Project Setup (Local)

1. Open terminal in the project root.
2. Install dependencies.
3. Run lint, tests, and build.

```powershell
npm ci
npm run lint
npm run test
npm run build
```

4. Start local dev server.

```powershell
npm run dev
```

## 3. Git Initialization and First Push

1. Initialize repository (if not already initialized).

```powershell
git init
git add .
git commit -m "Initial CI/CD practical project"
git branch -M main
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main
```

## 4. GitHub Actions CI/CD

Workflow file: `.github/workflows/ci-cd.yml`

### What it does
- On every push/PR: install, lint, test, build
- Uploads the production `dist/` folder as a build artifact

This workflow is CI-only now. Deployment is handled by Jenkins.

## 5. Jenkins Setup (Without Docker)

### 5.1 Install Jenkins directly

#### Option A: Windows service (recommended)
1. Install Java 17 (or Java 21).
2. Download Jenkins LTS installer from Jenkins official site.
3. Install Jenkins as a Windows Service.
4. Open Jenkins at `http://localhost:8080`.

#### Option B: Linux service
1. Install Java 17+.
2. Install Jenkins via apt/yum package instructions.
3. Start service:

```powershell
sudo systemctl enable jenkins
sudo systemctl start jenkins
```

### 5.2 Unlock Jenkins

Windows (initial admin password is shown in installation logs) or Linux:

```powershell
sudo cat /var/lib/jenkins/secrets/initialAdminPassword
```

1. Open `http://localhost:8080`.
2. Paste password.
3. Install suggested plugins.
4. Create admin user.

### 5.3 Install required Jenkins tools/plugins

In Jenkins:
1. **Manage Jenkins > Plugins**
   - Ensure `Pipeline`, `Git`, `GitHub`, `NodeJS` plugins are installed.
2. **Manage Jenkins > Tools > NodeJS installations**
   - Add NodeJS named `node20` (or any name).

### 5.4 Create Pipeline job

1. **New Item > Pipeline**.
2. Name: `practical-5-cicd`.
3. Under Pipeline definition select **Pipeline script from SCM**.
4. SCM: **Git**.
5. Repository URL: your repo URL.
6. Branch: `*/main`.
7. Script path: `Jenkinsfile`.
8. Save.

### 5.5 Run pipeline

1. Click **Build Now**.
2. Open **Console Output** and verify stages:
   - Checkout
   - Install Dependencies
   - Lint
   - Test
   - Build
   - Archive Build
   - Deploy (Main Branch Only)

## 6. Jenkins Deployment Output

The Jenkins pipeline copies built files from `dist/` to:
- Linux Jenkins: `/var/www/practical-5`
- Windows Jenkins: `C:\inetpub\wwwroot\practical-5`

To verify deployed files:

```powershell
dir C:\inetpub\wwwroot\practical-5
# Linux
ls -la /var/www/practical-5
```

## 7. Alternatives to GitHub Pages (Use Jenkins Deploy Target)

Choose one deployment target for Jenkins:
1. IIS on Windows server
   - Keep current pipeline default (`C:\inetpub\wwwroot\practical-5`).
   - Access site with IIS URL, for example `http://<server-ip>/practical-5`.
2. Nginx on Linux server
   - Keep Linux path `/var/www/practical-5`.
   - Configure Nginx root/alias to this folder.
   - Access site via `http://<server-ip>/` or domain.
3. Remote server over SSH (advanced)
   - Use Jenkins Publish Over SSH plugin to copy `dist/` to a remote VM.
   - This is useful when Jenkins and web server are different machines.

## 8. How to Demonstrate Complete CI/CD in Practical Exam

Use this flow:
1. Make a code change in webpage (`src/app.js` or `index.html`).
2. Commit and push to GitHub.
3. Show GitHub Actions running lint/test/build (CI).
4. Trigger Jenkins build (or use webhook).
5. Show Jenkins stage logs.
6. Show deployed output folder.
7. Open IIS/Nginx URL to show live deployment.

## 9. Optional: Trigger Jenkins Automatically from GitHub

1. In Jenkins job, enable **Build when a change is pushed to GitHub**.
2. In GitHub repo: **Settings > Webhooks > Add webhook**.
3. Payload URL: `http://<your-public-jenkins-url>/github-webhook/`
4. Content type: `application/json`.
5. Select push events.

## 10. Commands Summary

```powershell
npm ci
npm run lint
npm run test
npm run build
npm run dev
```

## 11. Pipeline Files

- Jenkins pipeline: `Jenkinsfile`
- GitHub Actions pipeline: `.github/workflows/ci-cd.yml`
- Unit tests: `tests/app.test.js`
- Web app source: `src/`

You can now present this as a complete CI/CD practical with automated build, test, and deployment.

# Pipeforge

A hands-on **GitLab CI/CD** pipeline project for automating linting, unit testing, static site building, and production deployment to **Netlify** using pure Node.js (zero external runtime dependencies and no custom Docker image builds).

- **Live Demo:** https://ci-cd-web-lab1.netlify.app
- **Runtime:** Node.js 22 (`node:22-alpine`)
- **CI/CD Platform:** GitLab CI/CD
- **Hosting:** Netlify (deployed via `netlify-cli`)

---

## Pipeline Architecture

Every push triggers a GitLab Runner spinning up clean `node:22-alpine` containers across sequential stages:

`test (lint_code & unit_test)` → `build (build_test)` → `deploy (deploy_web)` → `verify` *(optional)*

| Stage | Job | Description | Output / Artifact |
| :--- | :--- | :--- | :--- |
| **test** | `lint_code` | Runs `npm ci` and performs JavaScript syntax validation across source, build, and test files using `node --check` | Pass / Fail status |
| **test** | `unit_test` | Runs unit tests via Node's built-in `node:test` and `node:assert/strict` (verifying required source files, `<title>` tag, and build placeholders) | `junit.xml` report (`when: always`) integrated into GitLab's **Tests** tab |
| **build** | `build_test` | Executes `build/build.js` to bundle `src/` into `dist/`, injects `CI_COMMIT_SHORT_SHA` and UTC build timestamp into `index.html`, and validates `dist/index.html` | `dist/` artifact passed to downstream stages |
| **deploy** | `deploy_web` | Installs `netlify-cli@20.1.1` and deploys `dist/` to Netlify Production using masked CI/CD variables; supports `--json` URL extraction for `curl -fI` health checks or cross-stage reuse via `dotenv` artifacts | Live website on Netlify |

---

## Project Structure

```text
.
├── .gitlab-ci.yml      # Pipeline definition (stages, jobs, artifacts, rules)
├── .gitignore          # Excludes generated local artifacts (dist/, .netlify/, junit.xml)
├── package.json        # Scripts: lint, test, test:junit, build
├── package-lock.json   # Lockfile enabling reproducible installs with npm ci
├── src/                # Static web application source
│   ├── index.html      # Main page with __BUILD_VERSION__ and __BUILD_TIME__ placeholders
│   ├── style.css       # Stylesheet
│   └── app.js          # Client-side JavaScript
├── tests/
│   └── test.js         # Native Node.js unit test suite
└── build/
    └── build.js        # Build script generating dist/ with injected commit metadata
```

---

## Local Development & Testing

Requires **Node.js 22+**:

```bash
# 1. Validate JavaScript syntax
npm run lint

# 2. Run unit tests
npm test

# 3. Build production files into dist/
npm run build
```

When built locally, the version placeholder defaults to `local-dev`. Inside GitLab CI, it is automatically replaced with the 8-character commit SHA (`$CI_COMMIT_SHORT_SHA`).

---

## CI/CD Variables Setup (GitLab)

To keep credentials out of version control, configure the following variables under **Settings → CI/CD → Variables**:

| Key | Description | Recommended Settings |
| :--- | :--- | :--- |
| `NETLIFY_SITE_LAB_1_DANG_KHOI_ID` | Netlify Project ID / Site ID | Visible or Masked |
| `NETLIFY_AUTH_TOKEN_LAB_1` | Netlify Personal Access Token (**User settings → Applications**) | **Masked**, disable *Expand variable reference*; enable *Protect variable* when restricting deploys to the default branch |

---

## Key Concepts Practiced

- **Parallel Job Execution:** Running `lint_code` and `unit_test` concurrently within the `test` stage.
- **Native Test Reporting:** Exporting **JUnit XML** reports (`artifacts: reports: junit`) with `when: always` for pipeline visibility.
- **Cross-Stage Artifacts:** Passing compiled output (`dist/`) and runtime outputs (`dotenv`) between isolated CI containers.
- **Secrets & Branch Governance:** Injecting credentials via GitLab CI/CD Variables, enforcing deployment rules (`rules`), and maintaining clean Git history with `--no-rebase` merges (no force pushing).

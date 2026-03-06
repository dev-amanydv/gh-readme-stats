# GitHub Profile Stats

A production-grade GitHub statistics service that generates **beautiful, dark-themed SVG cards** for your GitHub profile README. Fetches real data via the GitHub GraphQL API and renders pixel-perfect cards with animations.

---

## ✨ Features

- **📊 Stats Card** — Commits, PRs, Issues, Stars, Repos
- **💻 Language Card** — Top languages with color-coded progress bar
- **📈 Contribution Card** — Yearly contributions with weekly sparkline chart
- **🔀 PR Card** — Merged/Open/Closed breakdown with donut chart
- **⚡ Fast** — In-memory + CDN caching (6-hour TTL)
- **🛡️ Reliable** — Graceful error SVG fallbacks on failures

---

## 🏗️ Architecture

```
gh-api/
├── api/                        # Vercel serverless endpoints
│   ├── stats.ts                # /api/stats?username=xxx
│   ├── languages.ts            # /api/languages?username=xxx
│   ├── contributions.ts        # /api/contributions?username=xxx
│   └── prs.ts                  # /api/prs?username=xxx
│
├── lib/
│   ├── github.ts               # GitHub GraphQL data fetching
│   ├── cache.ts                # In-memory cache with TTL
│   └── svg/
│       ├── common.ts           # Shared theme, icons, card wrapper
│       ├── statsCard.ts        # Stats card renderer
│       ├── languageCard.ts     # Language card renderer
│       ├── contributionCard.ts # Contribution card renderer
│       └── prCard.ts           # PR card renderer
│
├── utils/
│   └── formatting.ts           # Number formatting, XML escaping, language colors
│
├── types/
│   └── index.ts                # TypeScript interfaces
│
├── package.json
├── tsconfig.json
└── vercel.json
```

**Key design decisions:**

- **Single GraphQL query** per user — all 4 endpoints share one cached API call, minimizing rate limit usage
- **In-memory cache** (6h TTL) per serverless instance + **CDN Cache-Control headers** for edge caching
- **Graceful degradation** — API errors render a styled error SVG instead of broken images

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Fork/clone** this repository

2. **Install the Vercel CLI** (if not already installed):

   ```bash
   npm i -g vercel
   ```

3. **Create a GitHub Personal Access Token**:
   - Go to [GitHub Settings → Developer Settings → Personal Access Tokens](https://github.com/settings/tokens)
   - Generate a new token with `read:user` and `repo` scopes
   - Copy the token

4. **Deploy**:

   ```bash
   vercel
   ```

5. **Add the environment variable**:

   ```bash
   vercel env add GITHUB_TOKEN
   ```

   Paste your GitHub token when prompted.

6. **Redeploy** to pick up the env var:
   ```bash
   vercel --prod
   ```

### Deploy to Cloudflare Workers

1. Install Wrangler:

   ```bash
   npm i -g wrangler
   ```

2. Create a `wrangler.toml` in the project root:

   ```toml
   name = "github-profile-stats"
   main = "api/stats.ts"
   compatibility_date = "2024-01-01"

   [vars]
   # Set GITHUB_TOKEN as a secret instead:
   # wrangler secret put GITHUB_TOKEN
   ```

3. Add your token as a secret:

   ```bash
   wrangler secret put GITHUB_TOKEN
   ```

4. Deploy:
   ```bash
   wrangler deploy
   ```

> **Note:** Cloudflare Workers require adapting the Vercel handler signature. Consider using a framework like Hono for multi-runtime compatibility.

---

## 🔧 Local Development

1. **Clone and install**:

   ```bash
   git clone <your-repo-url>
   cd gh-api
   npm install
   ```

2. **Set up environment**:

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your GitHub Personal Access Token.

3. **Start the dev server**:

   ```bash
   npm run dev
   ```

4. **Test the endpoints**:
   - [http://localhost:3000/api/stats?username=dev-amanydv](http://localhost:3000/api/stats?username=dev-amanydv)
   - [http://localhost:3000/api/languages?username=dev-amanydv](http://localhost:3000/api/languages?username=dev-amanydv)
   - [http://localhost:3000/api/contributions?username=dev-amanydv](http://localhost:3000/api/contributions?username=dev-amanydv)
   - [http://localhost:3000/api/prs?username=dev-amanydv](http://localhost:3000/api/prs?username=dev-amanydv)

---

## 📖 API Reference

### Stats Card

```
GET /api/stats?username={github_username}
```

Returns an SVG card with commits, PRs, issues, stars, and repository count.

### Language Card

```
GET /api/languages?username={github_username}
```

Returns an SVG card with top 8 languages and a color-coded progress bar.

### Contribution Card

```
GET /api/contributions?username={github_username}
```

Returns an SVG card with total contributions and a 30-week activity sparkline.

### PR Card

```
GET /api/prs?username={github_username}
```

Returns an SVG card with merged/open/closed PR breakdown and a donut chart.

---

## 🖼️ Usage in GitHub Profile

Add these to your GitHub profile `README.md`:

```markdown
<!-- Stats -->
<img src="https://your-domain.vercel.app/api/stats?username=YOUR_USERNAME" alt="GitHub Stats" />

<!-- Languages -->
<img src="https://your-domain.vercel.app/api/languages?username=YOUR_USERNAME" alt="Top Languages" />

<!-- Contributions -->
<img src="https://your-domain.vercel.app/api/contributions?username=YOUR_USERNAME" alt="Contributions" />

<!-- PRs -->
<img src="https://your-domain.vercel.app/api/prs?username=YOUR_USERNAME" alt="PR Stats" />
```

**Side by side layout:**

```markdown
<p align="center">
  <img src="https://your-domain.vercel.app/api/stats?username=YOUR_USERNAME" width="49%" />
  <img src="https://your-domain.vercel.app/api/languages?username=YOUR_USERNAME" width="49%" />
</p>
```

---

## 🔒 Environment Variables

| Variable       | Required | Description                  |
| -------------- | -------- | ---------------------------- |
| `GITHUB_TOKEN` | ✅       | GitHub Personal Access Token |

The token needs `read:user` and `repo` scopes.

---

## 📄 License

MIT

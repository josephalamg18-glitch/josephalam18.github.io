# Joseph Alam — Developer Portfolio

A responsive, single-page developer portfolio built with **HTML, CSS, and vanilla JavaScript**. It has no build step, package manager, or framework dependency, so it can be hosted directly on GitHub Pages.

## 1. Personalize your content first

Open `assets/js/profile.js`. Update the `PORTFOLIO_PROFILE` object with your real information:

- `role`, `intro`, `aboutLead`, and `aboutDescription`
- `email`, `linkedin`, and `github`
- `resume` after adding your PDF résumé to the repository
- `skills`, `projects`, and `experience`

The Skills and Experience sections appear automatically when their arrays contain data. The project cards are generated from the `projects` array. Until projects are entered, the page shows a clear prompt rather than invented work.

### Example content format

```js
skills: [
  { name: "JavaScript", category: "LANGUAGE" },
  { name: "React", category: "FRAMEWORK" },
  { name: "Git & GitHub", category: "TOOLS" }
],

projects: [
  {
    title: "Project name",
    description: "What the project does, the problem it solves, and your contribution.",
    category: "WEB APPLICATION",
    stack: ["React", "Node.js", "MongoDB"],
    year: "2026",
    link: "https://your-live-project.com",
    code: "https://github.com/yourusername/project"
  }
],

experience: [
  {
    role: "Your job title",
    organization: "Company or organization",
    period: "2024 — PRESENT",
    description: "A short, factual summary of your responsibilities and impact."
  }
]
```

Replace the example values with details that accurately represent your experience. Remove any entries that do not apply.

## 2. Test locally

You can open `index.html` directly in a browser. For a local server, run this command from the project folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## 3. Publish with GitHub Pages

1. Create a new GitHub repository. For a personal site, the repository can be named `YOUR-USERNAME.github.io`. Otherwise, use any repository name.
2. Upload the **contents** of this folder to the repository root. Make sure `index.html` is at the root, not inside another nested folder.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. GitHub will publish the site and show its URL in the Pages settings.

For a project repository, the URL is usually `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`. For a personal repository named `YOUR-USERNAME.github.io`, it is `https://YOUR-USERNAME.github.io/`.

## 4. Before sharing the website

- Add a real profile photo if you want one; the current hero artwork is intentionally an abstract code illustration.
- Add your actual projects, skills, résumé, and work history.
- Set your professional email and GitHub URL in `profile.js`.
- Check all external links and test the mobile layout.
- Update the SEO description in `index.html` if you want a more specific professional summary.

## Technical notes

- No npm install or compilation is needed.
- No external JavaScript libraries are used.
- Google Fonts are optional; system fonts are used as fallbacks.
- The layout supports mobile, tablet, and desktop widths, keyboard navigation, and reduced-motion preferences.

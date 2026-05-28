# Neutral Zone Creations

Neutral Zone Creations is a custom boutique gifting website for personalized gifts, seasonal collections, team orders, teacher gifts, sports mom favorites, and thoughtful everyday occasions.

## Tech Stack

- Next.js
- Tailwind CSS
- Vercel-ready

## Run Locally

```bash
npm run dev
```

Then open `http://localhost:3000`.

## Editable Content

Most editable site content lives in:

```text
data/content/siteContent.ts
```

This file includes homepage copy, announcements, promo banners, campaign slots, seasonal presets, collection data, product data, internal launch checklists, and AI-friendly owner notes.

## Images

Place final image assets in these folders:

```text
public/images/hero
public/images/collections
public/images/products
```

Update the matching `imagePath`, `imageAlt`, and `imageAvailable` fields in `data/content/siteContent.ts` when real images are added.

## Product Sales Channels

Products support these `salesChannel` values:

- `website`: links to a local product detail page.
- `etsy`: links directly to Etsy.
- `both`: shows both website details and Etsy links.
- `coming-soon`: displays as coming soon without a purchase/detail link.

Do not use placeholder `href="#"` links for products.

## Seasonal Updates

Seasonal homepage behavior is controlled in `data/content/siteContent.ts`.

Useful structures include:

- `seasonalHomepageSettings`
- `seasonalHomepagePresets`
- `contentPreviewSettings`
- `homepageCampaignSlots`
- `seasonalLaunchChecklist`
- `launchReadiness`

These structures are designed to be AI-friendly and owner-friendly, so seasonal copy, preview products, campaign slots, archived products, and launch readiness notes can be updated without changing homepage components.

Archived products should stay in data for reference, but should remain hidden from public homepage and collection views.

## GitHub Backup Steps

Use these steps when you are ready to back up the project to GitHub.

1. Create a new empty repository on GitHub.

   Do not add a README, `.gitignore`, or license on GitHub if this project already has those files locally.

2. Open a terminal in the project folder.

   ```bash
   cd path/to/neutral-zone-creations
   ```

3. Run `git init` if the project is not already a Git repository.

   ```bash
   git init
   ```

4. Add the project files.

   ```bash
   git add .
   ```

5. Commit the changes.

   ```bash
   git commit -m "Prepare Neutral Zone Creations website for backup"
   ```

6. Connect the GitHub remote repository.

   Replace `YOUR-USERNAME` and `YOUR-REPOSITORY-NAME` with the GitHub repository details.

   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY-NAME.git
   ```

7. Push the project to GitHub.

   ```bash
   git branch -M main
   git push -u origin main
   ```

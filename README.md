## EndoAware Kenya (Hackathon MVP)

EndoAware Kenya is a progressive web app (PWA) to help Kenyan women and people with periods track endometriosis symptoms, see simple insights, generate a doctor report, and find local support — with data staying on their own device.

### Tech stack

- **Frontend**: React + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Icons**: lucide-react
- **PDF**: jsPDF
- **PWA**: Vite + `vite-plugin-pwa`

### Getting started

1. **Install dependencies**

```bash
npm install
```

2. **Run the dev server**

```bash
npm run dev
```

Then open the printed `http://localhost:5173` URL in your browser.

3. **Build for production**

```bash
npm run build
```

4. **Preview the production build**

```bash
npm run preview
```

### PWA notes

- The app is configured as a PWA using `vite-plugin-pwa` and `manifest.webmanifest`.
- When you run `npm run build`, the service worker and manifest are generated.
- In supported browsers (like Chrome on Android), you should see an option to "Install app" or "Add to Home screen" after visiting the site.

### Next steps

- Implement the full symptom logger with:
  - Body map component
  - Pain intensity slider
  - Cycle day and triggers
  - Mood, energy, and bleeding fields
  - LocalStorage persistence
- Add rule-based insights and placeholder AI messaging.
- Wire up jsPDF to create a simple, readable doctor report PDF.
- Refine Swahili translations and accessibility copy.


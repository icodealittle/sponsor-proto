# Class Sponsor — clickable prototype (TypeScript + CSS)

A working prototype of the "Find a Class Sponsor" wireframes: marketing pages → SSO login gate →
portal hub → Sponsor Database (table/card views, search, filters, sort, empty state) → Sponsor Profile →
Request a Sponsor → Submit a Sponsor → Thank-you → My Requests & Submissions (progress trackers, cancel modal, empty states).

## Run

```bash
npm install
npm run dev        # http://localhost:5173 with live rebuilds
npm run build      # dist/app.js, dist/app.css and dist/standalone.html (single file, opens offline)
npm run typecheck
```

## Structure

```
src/
  main.ts          router, login modal, global actions
  types.ts         Sponsor, TrackedItem, Filters, AppState
  data.ts          mock sponsors, stage names, seed requests
  state.ts         in-memory state + localStorage persistence
  ui.ts            safe html`` templating, modal, toast, stepper, badges, form validation
  styles.css       design tokens + all component styles (responsive)
  views/
    layout.ts      site/app headers, footer (demo tools)
    marketing.ts   Programs & Partnerships, Find a Class Sponsor, portal hub
    database.ts    Sponsor Database
    sponsor.ts     Sponsor profile + Request form
    submit.ts      Submit a Sponsor + Thank-you
    requests.ts    My Requests & Submissions
```

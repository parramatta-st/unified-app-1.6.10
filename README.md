# Success Tutoring Unified Portal (v1.6.10)

This zip contains a complete Next.js app that merges Feedback + Print.
- Dark/orange theme
- Mobile-friendly UI
- Tutor login with cookie
- Student picker supports BOTH sheet formats:
  - `id, firstName, lastName, gender, parentName, parentEmail, years`
  - `Name, Email, Year, Gender, Pronouns`
- Feedback uses student **first name** in subject/body; tokenized pronouns
- Print shows tiles flow + "Print Topic" and individual print

## Run locally
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Required env (Vercel and local .env.local)
- NEXT_PUBLIC_CONTACTS_CSV_URL
- NEXT_PUBLIC_CURRICULUM_CSV_URL
- NEXT_PUBLIC_SHEET_REFRESH_MS (optional, e.g. 300000)
- NEXT_PUBLIC_CAMPUS_NAME
- NEXT_PUBLIC_CAMPUSES_JSON
- TUTOR_PASSWORD
- MAIL_USER, MAIL_PASS, REPLY_TO
- PRINT_API_URL, PRINT_API_TOKEN
- PRINT_PROXY_TIMEOUT_MS (e.g. 15000)
- PRINT_LOG_WEBHOOK_URL

## Protecting pages
`middleware.ts` redirects `/feedback` and `/print` to `/login` if cookie `st_auth` is not present.

## Notes
- Header keeps brand/nav only (connection badge is shown on Print page to avoid layout shift).
- Student list opens with full list on focus, filters as you type, closes on pick, reopens on focus.
- All buttons have consistent font size; logo is padded on mobile.

# Mosisa Shifera — Developer Portfolio

Personal portfolio website for Mosisa Shifera (Computer Science student at Ambo University & aspiring Full-Stack Developer).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm start
```

## Environment Variables

Copy `.env.example` to `.env` and configure optional values:

- `RESEND_API_KEY`: API key from [Resend](https://resend.com) for direct email delivery through `/api/contact`.
- `CONTACT_TO_EMAIL`: Recipient inbox (`mosisashifera6@gmail.com`).
- `CONTACT_FROM_EMAIL`: Verified sender address for Resend.

## Deploying to Vercel

1. Push this project to GitHub.
2. Import the repository in Vercel (Vite + `/api/contact` serverless function are preconfigured in `vercel.json`).
3. Add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` in Vercel **Project Settings → Environment Variables**.

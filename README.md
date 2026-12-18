# Mosisa Shifera — Developer Portfolio (`mosisa-portfolio`)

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

## Deploying to Vercel as `mosisa-portfolio`

### Option A: Via Vercel CLI
```bash
npm i -g vercel
vercel --prod --name mosisa-portfolio
```

### Option B: Via GitHub + Vercel Dashboard
1. Push this project to a GitHub repository named `mosisa-portfolio`.
2. Import the repository at [vercel.com/new](https://vercel.com/new) and set the **Project Name** to `mosisa-portfolio`.
3. `vercel.json` is already configured for Vite (`dist`) and `/api/contact`.
4. Add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` in Vercel **Project Settings → Environment Variables** if you want live contact form emails.

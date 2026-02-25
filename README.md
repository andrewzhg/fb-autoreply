# Facebook Marketplace Auto Reply + WhatsApp Alert

This is a tiny Express server that:

1. Listens for Facebook Messenger webhook events from your Page.
2. Auto-replies "Be there soon" any time a buyer says "be there soon".
3. Sends a WhatsApp notification to your employee via Twilio.

## Prerequisites

- Facebook Page + Meta developer app with the Messenger product enabled.
- Page access token with `pages_messaging` permission.
- Twilio account with WhatsApp sandbox (or production WhatsApp sender) configured.

## Setup

1. Copy `.env.example` to `.env` and fill in the secrets:
   ```bash
   cp .env.example .env
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run locally (optional):
   ```bash
   npm start
   ```

## Deploying

Deploy anywhere that can run Node.js (Render, Fly.io, Railway, etc.). Ensure these environment variables are set in the hosting platform:

- `PAGE_TOKEN`
- `VERIFY_TOKEN`
- `TWILIO_SID`
- `TWILIO_TOKEN`
- `TWILIO_FROM` (e.g., `whatsapp:+14155238886`)
- `EMPLOYEE_NUMBER` (e.g., `whatsapp:+14165551234`)

## Meta Webhook Configuration

1. In Meta App Dashboard → **Messenger → Settings → Webhooks**, add the deployed URL: `https://YOUR_HOST/webhook`.
2. Use the same `VERIFY_TOKEN` value you set in the environment variable.
3. Subscribe to `messages` and connect your Page.

## Twilio WhatsApp Notes

- For the sandbox, both you and your employee must send the provided join code to the Twilio sandbox number before they can receive messages.
- When you move to production, update `TWILIO_FROM` to your approved WhatsApp-enabled number and remove the sandbox join requirement.

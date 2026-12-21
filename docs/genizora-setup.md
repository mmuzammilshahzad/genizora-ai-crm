# Genizora AI CRM — first development increment

This is an independent WACRM fork. Preserve its MIT license. The original Partner OS and existing WordPress database are not changed.

## Try the two panels
Deploy to a **new staging web app** with its own Supabase project (see upstream README). Sign in as the CRM account owner. On Windows the dashboard uses the full sidebar. On a phone the owner has quick access to dashboard, inbox, AI agents, automations and settings in a bottom bar. These are responsive web views, not compiled EXE/APK clients yet.

## 30-day repeat purchase workflow
1. Create distinct contact tags for delivered orders and active marketing opt-in. Record actual consent, and remove the consent tag immediately when permission is withdrawn.
2. In Automations open **Repeat purchase · 30 days**. It is a draft, not an active sender. Configure the delivery trigger tag, the positive consent condition tag, and an approved WhatsApp marketing message template and language. Do not use a free-text message after a month.
3. Enable only after a staging test. Add the delivery tag when a real order is confirmed delivered; for a subsequent delivery remove/re-add the trigger tag for that new event. Avoid adding it repeatedly for the same delivery. A new pending wait supersedes an older pending wait for that same automation/contact in the existing engine.
4. Configure a reliable server-side scheduler to call GET /api/automations/cron with the x-cron-secret header matching AUTOMATION_CRON_SECRET. Keep the secret server-side. Do not depend on an open PC or phone.
5. Verify with a test contact and a short wait first: consent present sends only the approved template; withdrawn consent skips; inactive automation does not resume; stale or duplicate deliveries are handled. Restore 30 days before approving activation.

The consent tag is an operational safeguard, not a replacement for opt-in records or Meta approval. The engine checks the tag at send time. Order/courier event integration and end-to-end deduplication across actual order IDs remain future work. No outbound sends are enabled by this change.

## Required staging configuration
Use a separate Supabase project and apply the upstream migrations; set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, ENCRYPTION_KEY and appropriate Meta test configuration through secure hosting environment variables. Set the cron secret. Do not copy credentials, customer records or live webhook URLs into this public fork. Test with a separate WhatsApp number; don't change the existing Partner OS webhook until migration has been approved.

Use Settings to configure the existing AI provider/knowledge base (OpenAI or Anthropic) and test draft replies first. Keep auto-reply off until safe business content, escalation, and permissions are verified. Specialized owner/booking/courier agents and native packages require separate implementation.

## Acceptance
Run npm ci, npm run lint, npm run typecheck, npm test and npm run build. Check desktop sidebar, phone shortcuts at 360px and 430px, inbox height and scrolling, and owner-vs-nonowner behavior. Verify the new automation with real staging scheduling and a test-approved template before production.

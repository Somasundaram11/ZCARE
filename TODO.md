# ZCARE TODO

Phase 1 is complete. The auth crash-loop fixes are already applied.

## Phase 2 - OTP Forgot Password Flow
- Wire `ForgotPasswordPage` to backend endpoints.
- Add server routes for requesting OTP, verifying OTP, and resetting password.
- Store OTP and expiry on `User`.
- Return errors in `{ error: "message" }` format.

## Phase 3 - Wire Pages To Real API
- Connect Dashboard to real wellness summary data.
- Connect CheckIn to logs API.
- Connect CoachPage to chat API.
- Connect JournalPage to journals API.
- Connect AnalyticsPage to analytics API.
- Connect ProfilePage to auth/profile data.

## Phase 4 - Analytics Charts
- Add charts for mood, sleep, water, exercise, and streak trends.
- Keep chart components responsive.
- Use existing app colors from `client/src/utils/tokens.js`.

## Phase 5 - UX Hardening
- Make the sidebar responsive on mobile.
- Add error boundaries around the app shell and private page area.
- Add toast notifications for success and error states.

## Phase 6 - Production Build Config
- Verify Vite production build.
- Verify backend production env handling.
- Document deployment commands and required env vars.

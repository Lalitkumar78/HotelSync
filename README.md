# HostelSync — AI-Powered Hostel Room Allocation & Student Management

Full-stack MERN application: React + Express + MongoDB, with Gemini-powered AI features
(roommate matching, allocation optimization, complaint categorization, chatbot, vacancy
prediction) and Socket.IO for real-time updates.

```
hostelsync/
├── backend/     Express API, Mongoose models, JWT auth, Socket.IO, Gemini integration
├── frontend/    React (Vite) app, SCSS design system
└── README.md    (this file)
```

## 1. Prerequisites

- Node.js 18+
- A MongoDB Atlas cluster (free tier is fine) — or local MongoDB
- A Gemini API key from Google AI Studio (for the AI features)

## 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and fill in:
- `MONGO_URI` — your MongoDB Atlas connection string
- `JWT_SECRET` / `JWT_REFRESH_SECRET` — any long random strings
- `GEMINI_API_KEY` — your Gemini API key

Seed some sample data (one warden, one hostel, one block, 12 rooms):

```bash
node seed.js
```

This prints a warden login you can use immediately:
`warden@hostelsync.test` / `Warden@123`

Start the server:

```bash
npm run dev
```

The API runs on `http://localhost:5000`. Health check: `GET /api/v1/health`.

## 3. Frontend setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Opens on `http://localhost:5173`. It proxies `/api` calls to the backend during dev
(see `vite.config.js`), and the `.env` also points directly at the API/socket URLs.

## 4. Trying it out

1. Register a student account at `/register`.
2. Log in as the seeded warden (`warden@hostelsync.test` / `Warden@123`, select "Warden / Admin" at login) to see the vacancy dashboard.
3. Log in as your student account, submit a hostel application from **Apply for Hostel**.
4. Switch back to the warden account, go to **Applications**, and approve it.
5. As warden, manually allocate a room to that student via the `/api/v1/admin/allocations` endpoint (a dedicated allocation-builder UI isn't included yet — see "What's stubbed" below) — or extend the Applications page to add a "assign room" action.
6. Back on the student side, **My Allocation** will show the key-tag card with room details.

## 5. What's fully built vs. stubbed

**Fully built:** auth (JWT + refresh token), student profile/preferences, hostel & room
listing, live availability, hostel applications (submit/review/approve), room allocation
(manual, via API), complaints (with AI auto-categorization), leave requests, visitor pass
requests (with signed QR generation on approval), notices (with Socket.IO broadcast),
vacancy dashboard.

**Included as backend routes but no dedicated frontend page yet** (easy to wire up — the
API is ready): fee payments, maintenance requests, lost & found, room change requests,
attendance. These all have Mongoose models; add controllers/routes following the same
pattern as `complaintController.js` if you want them.

**AI features:** all four Gemini-backed endpoints are implemented and wired
(`/api/v1/ai/roommate-match`, `/allocate-optimize`, `/chatbot`, `/vacancy-predict`), plus
automatic complaint categorization on submit. The allocation-optimization endpoint only
*proposes* a plan — it never writes to the database directly, so a warden must review and
confirm each suggested pairing via the normal allocation endpoint.

**Not implemented (out of scope for this pass):** digital hostel ID card rendering,
QR-based physical room verification scanner UI, attendance roll-call UI, analytics charts
beyond the vacancy dashboard. The data model and API design in the earlier design doc
cover these — happy to build any of them next.

## 6. Real-time events (Socket.IO)

Client connects and joins rooms:
```js
socket.emit("join", { studentId, hostelId });
```
Server emits: `allocation:update`, `complaint:update`, `notice:new`, `vacancy:update`,
`visitor:status`. The frontend scaffold doesn't wire up socket listeners yet (data is
fetched via REST/polling) — add a `socket.io-client` connection in `AuthContext` or a
dedicated hook if you want live updates instead of refresh-to-see.

## 7. Security notes already applied

- Passwords hashed with bcrypt (10 salt rounds)
- JWT access + refresh token rotation, refresh token in httpOnly cookie
- Role-based middleware on all `/admin/*` and AI routes
- Rate limiting on `/auth/*` and `/ai/*`
- QR codes are HMAC-signed so they can't be forged

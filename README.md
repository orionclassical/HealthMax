# HealthMax Backend API

Health-focused food scanner API with gamification & personalization

## Overview

HealthMax is a backend API that helps users make healthier food choices by:
- Scanning product barcodes to get nutritional information
- Calculating health scores based on nutrients and personal health goals
- Providing healthier alternatives in the same category
- Tracking scanning history with gamification elements

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **External API:** Open Food Facts

## Project Structure

```
fitmax-backend/
├── src/
│   ├── config/           # Configuration files
│   │   ├── supabase.js  # Supabase client
│   │   └── README.md    # Config documentation
│   ├── controllers/     # Request handlers
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── historyController.js
│   │   ├── gamificationController.js
│   │   ├── dashboardController.js
│   │   ├── profileController.js
│   │   ├── syncController.js
│   │   └── README.md    # Controllers documentation
│   ├── middleware/     # Express middleware
│   │   ├── authMiddleware.js
│   │   └── README.md    # Middleware documentation
│   ├── routes/         # Route definitions
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── historyRoutes.js
│   │   ├── gamificationRoutes.js
│   │   ├── dashboardRoutes.js
│   │   ├── profileRoutes.js
│   │   ├── syncRoutes.js
│   │   └── README.md    # Routes documentation
│   ├── services/       # Business logic
│   │   ├── scoringService.js
│   │   ├── personalizationService.js
│   │   ├── gamificationService.js
│   │   ├── alternativeService.js
│   │   └── README.md    # Services documentation
│   ├── app.js          # Express app setup
│   └── server.js       # Server entry point
├── package.json
├── package-lock.json
└── .gitignore
```

## API Endpoints

| Method | Endpoint             | Description                    | Auth Required |
|--------|---------------------|-------------------------------|---------------|
| POST   | `/api/auth/register` | Register a new user           | No            |
| POST   | `/api/auth/login`   | Login user                    | No            |
| GET    | `/api/product/:barcode` | Get product by barcode + health score   | Optional      |
| POST   | `/api/history`      | Save scan to history         | Yes           |
| GET    | `/api/history`      | Get scan history             | Yes           |
| GET    | `/api/gamification` | Get user's gamification     | Yes           |
| GET    | `/api/dashboard`    | Get user dashboard data     | Yes           |
| GET    | `/api/leaderboard`  | Global ranking               | Yes           |
| POST   | `/api/profile`     | Save user profile            | Yes           |
| GET    | `/api/profile`    | Get user profile             | Yes           |
| POST   | `/api/sync`        | Sync offline scan data       | Yes           |
| GET    | `/health`          | Health check                 | No            |

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Supabase account (for database)

### Installation

```bash
# Install dependencies
npm install
```

### Environment Setup

Copy `.env.example` to `.env` and fill in real values:

```bash
cp .env.example .env
```

```env
PORT=3000

# Supabase project settings (Project Settings -> API)
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_KEY=your_supabase_service_role_key

# Used to sign/verify any custom JWTs issued by this API
JWT_SECRET=change-me

# Nutrition/AI fallback sources used when a barcode isn't in Open Food Facts
USDA_API_KEY=your_usda_api_key                     # https://fdc.nal.usda.gov/api-key-signup.html
FATSECRET_CLIENT_ID=your_fatsecret_client_id       # https://platform.fatsecret.com/api
FATSECRET_CLIENT_SECRET=your_fatsecret_client_secret
GEMINI_API_KEY=your_gemini_api_key                 # https://aistudio.google.com/app/apikey
OPENAI_API_KEY=your_openai_api_key                 # https://platform.openai.com/api-keys
```

The database tables this service expects (`user_profiles`, `products`, `scans`,
`gamification`, …) are documented with ready-to-run `CREATE TABLE` SQL in
[`src/config/README.md`](./src/config/README.md).

### Running the Server

```bash
# Development (auto-reload via nodemon)
npm run dev

# Production
npm start
```

The server will start on `http://localhost:3000` (or the PORT specified in .env). Verify
it's up with:

```bash
curl http://localhost:3000/health
# {"status":"ok"}
```

### Connecting the frontend

The [`HealthMax-FrontEnd`](../HealthMax-FrontEnd) Expo app reads this API's address from
`API_BASE_URL` in `app/utils/api.ts`. Point it at wherever this server is reachable from the
device you're testing on (`localhost` for web, your machine's LAN IP for a physical phone)
— see that project's README for details.

---

## How to Test in Postman

### Step 1: Register a User

- **Method:** POST
- **URL:** `http://localhost:3000/api/auth/register`
- **Headers:** `Content-Type: application/json`
- **Body:**
```json
{
  "email": "testuser@example.com",
  "password": "TestPassword123!",
  "age": 30,
  "weight": 75,
  "health_goal": "low-sugar",
  "dietary_preference": "vegetarian"
}
```

### Step 2: Login

- **Method:** POST
- **URL:** `http://localhost:3000/api/auth/login`
- **Headers:** `Content-Type: application/json`
- **Body:**
```json
{
  "email": "testuser@example.com",
  "password": "TestPassword123!"
}
```

Copy the `access_token` from the response for later requests.

### Step 3: Scan a Product

- **Method:** GET
- **URL:** `http://localhost:3000/api/product/5000159484695`
- **Headers:** `Authorization: Bearer <your_access_token>`

### Step 4: Save a Scan

- **Method:** POST
- **URL:** `http://localhost:3000/api/history`
- **Headers:** 
  - `Content-Type: application/json`
  - `Authorization: Bearer <your_access_token>`
- **Body:**
```json
{
  "barcode": "5000159484695",
  "score": 4
}
```

### Step 5: Get Dashboard

- **Method:** GET
- **URL:** `http://localhost:3000/api/dashboard`
- **Headers:** `Authorization: Bearer <your_access_token>`

---

## Detailed Documentation

For more detailed information about each component:

- [Routes Documentation](./src/routes/README.md) - API endpoints with sample requests
- [Controllers Documentation](./src/controllers/README.md) - Business logic explained
- [Services Documentation](./src/services/README.md) - Score calculation, personalization, gamification
- [Middleware Documentation](./src/middleware/README.md) - Authentication middleware
- [Config Documentation](./src/config/README.md) - Supabase setup and database schema

---

## Sample Barcodes for Testing

| Barcode         | Product Name        | Category     |
|----------------|-------------------|--------------|
| 5000159484695  | Cadbury Dairy Milk | Chocolate   |
| 4006381333931  | Haribo Goldbears   | Candy       |
| 7622210449283  | Oreo Cookies       | Snacks      |
| 8076809513753  | Barilla Pasta      | Pasta       |

---

## Health Score System

Products are scored 0–100, with a letter grade:

| Score  | Grade | Meaning       |
|--------|-------|---------------|
| 75–100 | A     | Great choice  |
| 60–74  | B     | Decent        |
| 45–59  | C     | Not ideal     |
| 30–44  | D     | Avoid         |
| 0–29   | E     | Avoid         |

**Scoring factors (penalties/bonuses applied to a 100-point baseline):**
- Sugar, saturated fat, sodium, energy — penalties for high values
- NOVA processing group 4 (ultra-processed) — penalty, and caps the max score at 40–45
  regardless of other nutrients
- Additive count — small penalty
- Fiber, protein — bonuses for high values

**Personalization:**
Scores are adjusted based on the user's health goal and dietary preference (set via
`/api/profile`), which scale the sugar/sodium/fat penalties up or down per user.

---

## Gamification Features

- **Points:** Earn 10 points for healthy scans, 5 for moderate
- **Streaks:** Track consecutive scanning days
- **Badges:** 
  - 💯 Centurion (100+ points)
  - 🔥 7-Day Streak (7 days in a row)
  - 💚 Health Hero (80%+ healthy choices)

---

## Offline Sync

The API supports syncing offline scan data from mobile apps:
- Accepts local scan history
- Checks for duplicates
- Merges gamification stats

---

## License

MIT

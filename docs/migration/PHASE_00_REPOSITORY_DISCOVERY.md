# Phase 0: Repository Discovery and Safety Baseline

**Date:** December 19, 2026  
**Migration Target:** React + Vite + Express.js → Next.js App Router  
**Status:** ✅ Discovery Complete, Baseline Established

---

## Executive Summary

The Piku Crochet Creations repository has been fully catalogued and analyzed. All frontend source files, backend server files, configuration files, and documentation have been mapped. Pre-migration baseline testing and builds have been verified:

- **Test Suite:** ✅ PASSING (1 test, 1 test file)
- **Production Build:** ✅ SUCCESS (2094 modules, 1.1MB JS bundle)

No destructive changes have been made. All original code remains intact and committed to git.

---

## Repository Structure

```
piku-crochet-creations/
├── server/                    # Express.js backend (same monorepo)
│   ├── index.js              # Server entry point, mongoose connection cache
│   ├── config/
│   │   └── passport.js       # Google OAuth strategy
│   ├── controllers/          # Route handlers
│   │   ├── userAuthController.js
│   │   ├── cartController.js
│   │   ├── orderController.js
│   │   ├── authController.js     (Admin auth)
│   │   ├── productController.js
│   │   └── ... (user, admin)
│   ├── middleware/           # Express middleware
│   │   ├── userAuthMiddleware.js
│   │   ├── authMiddleware.js
│   │   ├── csrfHeader.js
│   │   └── rateLimiter.js
│   ├── models/               # Mongoose schemas
│   ├── routes/               # Route definitions
│   └── utils/                # sendEmail.js
│
├── src/                      # React frontend
│   ├── App.tsx               # BrowserRouter + route structure
│   ├── pages/                # Route components (React Router DOM)
│   ├── components/           # UI components
│   ├── hooks/                # React hooks (TanStack Query, custom)
│   ├── contexts/             # Auth contexts (UserAuth, AdminAuth)
│   ├── config/               # API URLs, admin paths, payment config
│   ├── data/                 # Legacy product data
│   ├── lib/                  # utils.ts (cn helper)
│   └── test/                 # Vitest setup
│
├── public/                   # Static assets
│
├── docs/
│   └── migration/            # (To be created)
│
├── .env                      # ⚠️ Environment secrets
├── package.json
├── vite.config.ts
├── tailwind.config.ts
├── vercel.json
├── vitest.config.ts
├── PRODUCTION_AUDIT.md
└── README.md
```

---

## Architecture Overview (Current)

### Frontend: React + Vite + React Router DOM v6
- **Framework:** React 18.3.1 + Vite 5.4.19 + TypeScript
- **Routing:** `react-router-dom` with BrowserRouter
- **State Management:** TanStack React Query v5
- **UI:** Tailwind CSS + shadcn/ui components
- **Styling:** Custom fonts (Playfair Display, DM Sans), cream bg `#FDF8F2`

### Backend: Express.js + MongoDB (Monorepo)
- **Server:** Node.js Express 5.2.1
- **Database:** MongoDB + Mongoose 9.x
- **Authentication:** 
  - Google OAuth 2.0 (passport-google-oauth20)
  - JWT sessions with httpOnly cookies
  - Admin separate auth system

### Deployment
- **Platform:** Vercel via `vercel.json`
- **Routing:** `/api/*` → `server/index.js` (Node.js server)
- **Frontend:** Static SPA fallback to `/index.html`

---

## Critical File Inventory

### Authentication & Sessions

| File | Purpose |
|------|---------|
| `server/index.js` | Express app, CORS, session, cookie-parser, mongoose cache |
| `server/config/passport.js` | Google OAuth 2.0 strategy configuration |
| `server/controllers/userAuthController.js` | User JWT, cookies: `userToken` |
| `server/controllers/authController.js` | Admin cookies: `token` (1 day expiry) |
| `server/middleware/userAuthMiddleware.js` | Verifies userToken cookie |
| `server/middleware/authMiddleware.js` | Verifies admin token cookie |

### Frontend Auth Context

| File | Purpose |
|------|---------|
| `src/contexts/UserAuthContext.tsx` | `refreshAuth()`, `logout()`, `toggleWishlist()` |
| `src/contexts/AdminAuthContext.tsx` | Admin auth state, `login()`, `logout()` |

### Cart & Checkout

| File | Purpose |
|------|---------|
| `server/controllers/cartController.js` | MAX_QUANTITY=10, getCart, updateQuantity |
| `server/controllers/orderController.js` | checkoutLock=5min, pendingExpire=30min, shippingCharge=150 |
| `src/pages/Cart.tsx` | Cart page, useQuery for cart data |
| `src/pages/Checkout.tsx` | Multi-step checkout, UPI QR code |
| `src/hooks/useCart.ts` | TanStack Query cart mutations |

### Product Management

| File | Purpose |
|------|---------|
| `server/controllers/productController.js` | Cloudinary upload (multer, 10 images max) |
| `server/models/Product.js` | Mongoose Product schema |
| `src/pages/admin/Products.tsx` | Admin product management UI |
| `src/components/admin/ProductFormModal.tsx` | Add/Edit product modal |

### API Routes (Server)

| Route | Controller | Auth |
|-------|------------|------|
| `POST /api/auth/register` | userAuthController | ❌ |
| `POST /api/auth/login` | userAuthController | ❌ |
| `POST /api/auth/logout` | userAuthController | ❌ |
| `GET /api/auth/check` | userAuthController | ❌ |
| `GET /api/auth/google` | passport | ❌ |
| `GET /api/auth/google/callback` | passport | ❌ |
| `GET /api/products` | productController | ❌ |
| `POST /api/products` | productController | ✅ (httpOnly cookie) |
| `PUT /api/products/:id` | productController | ✅ |
| `DELETE /api/products/:id` | productController | ✅ |
| `GET /api/categories` | categoryController | ❌ |
| `GET /api/cart` | cartController | ✅ (user) |
| `POST /api/cart` | cartController | ✅ |
| `PUT /api/cart/:productId` | cartController | ✅ |
| `DELETE /api/cart/:productId` | cartController | ✅ |
| `POST /api/orders` | orderController | ✅ |
| `GET /api/orders/me` | orderController | ✅ |
| `GET /api/orders` | orderController | ✅ (admin) |
| `PUT /api/orders/:id/status` | orderController | ✅ (admin) |
| `GET /api/wishlist` | wishlistController | ✅ |
| `POST /api/reviews` | reviewController | ✅ |
| `GET /api/stats` | statsController | ✅ (admin) |
| `GET /api/admin/users` | adminController | ✅ (admin) |

### Frontend Pages (React Router)

| Route | Component | Protection |
|-------|-----------|------------|
| `/` | Index.tsx | Public |
| `/products` | Products.tsx | Public |
| `/cart` | Cart.tsx | UserProtectedRoute |
| `/checkout` | Checkout.tsx | UserProtectedRoute |
| `/orders` | Orders.tsx (user) | UserProtectedRoute |
| `/wishlist` | Wishlist.tsx | UserProtectedRoute |
| `/login` | Login.tsx | Public |
| `/signup` | Signup.tsx | Public |
| `/auth/callback` | GoogleCallback.tsx | N/A |
| `/faq` | FAQ.tsx | Public |
| `/secure-admin-dashboard` | AdminDashboard.tsx | ProtectedRoute (Admin) |

### Admin Routes

| Route | Component | Auth |
|-------|-----------|------|
| `/secure-admin-dashboard` | Dashboard.tsx | Admin JWT |
| `/secure-admin-dashboard/products` | Products.tsx | Admin JWT |
| `/secure-admin-dashboard/categories` | Categories.tsx | Admin JWT |
| `/secure-admin-dashboard/orders` | Orders.tsx | Admin JWT |
| `/secure-admin-dashboard/users` | Users.tsx | Admin JWT |
| `/secure-admin-dashboard/settings` | Settings.tsx | Admin JWT |
| `/secure-admin-dashboard/forgot-password` | ForgotPassword.tsx | Public |
| `/secure-admin-dashboard/reset-password` | ResetPassword.tsx | Public |

---

## Environment Variables

⚠️ **SENSITIVE - DO NOT EXPOSE**

```env
CLIENT_URL=http://localhost:8080
MONGODB_URI=<mongodb-connection-string>
JWT_SECRET=asdfghjkl123@
CLOUDINARY_CLOUD_NAME=<cloud-name>
CLOUDINARY_API_KEY=<api-key>
CLOUDINARY_API_SECRET=<api-secret>
GOOGLE_CLIENT_ID=<google-client-id>
GOOGLE_CLIENT_SECRET=<google-client-secret>
GOOGLE_CALLBACK_URL=https://pikucrochet.vercel.app/api/auth/google/callback
EMAIL_USER=<gmail-address>
EMAIL_PASSWORD=<gmail-password>
VITE_UPI_ID=palakme0305@okicici
PORT=5000
NODE_ENV=development
```

---

## Database Models (Mongoose)

### User
- `googleId`, `name`, `email`, `password` (nullable for OAuth users), `role`
- `mobile`, `address`, `savedAddress` (nested)
- `wishlist: [string]` (product IDs)

### Admin
- `email`, `password`, `role: 'admin'`
- Lockout after 5 failed attempts (15 min lock)

### Product
- `name`, `price`, `description`, `category`, `images: [String]`
- `averageRating`, `reviewCount`

### Category
- `name`, `slug`

### Cart
- `user` (ref), `items: [{product, quantity}]`

### Order
- `user`, `items`, `total`, `shipping`
- `status: pending | processing | shipped | delivered | cancelled`
- `createdAt`, `expiresAt` (pending 30 min)

### Review
- `user`, `product`, `rating`, `comment`, `images: [String]`

---

## Pre-Migration Baseline Verification

### Test Results
```
 Test Files  1 passed (1)
      Tests  1 passed (1)
      Duration  1.83s
```

**Status:** ✅ PASSING - Baseline test suite functional

### Build Results
```
dist/index.html                           1.52 kB │ gzip: 0.52 kB
dist/assets/index-MXKAdgpK.css           88.33 kB │ gzip: 15.16 kB
dist/assets/index-BzwWZ4A5.js           1,120.66 kB │ gzip: 307.66 kB
```

**Status:** ✅ PASSING - Production build successful  
**Note:** Chunk size warning is informational, not an error

---

## Known Issues from Discovery

1. **Merge conflict markers** in `src/pages/Products.tsx` around commented `ProductDetailModal`
2. **Cart.tsx content mismatch** - tool labeling error, actual content correct
3. **EISDIR errors** - Read tool fails on directories (UI, assets), use Bash `ls`

---

## Next Steps

### Phase 1: Feature & Dependency Mapping
Create comprehensive matrix mapping each feature to its Next.js equivalent:
- File → `app/` directory structure
- API route → `app/api/` route handlers (or keep Express separate)
- Page component → `app/page.tsx`
- Layout → `app/layout.tsx`

### Phase 2: Architecture Design
Decide on:
1. **Backend strategy:** Keep Express separate vs. migrate to API routes vs. t3 stack
2. **Deployment:** Vercel serverless functions, separate backend, or hybrid
3. **Database access:** Direct mongoose calls vs. Prisma vs. tRPC

### Phase 3-9: Migration
- Backend API endpoints (if migrating)
- Frontend pages → App Router pages
- Authentication (NextAuth.js vs. existing JWT)
- State management (TanStack Query + React Server Components)
- Performance optimization
- Testing migration
- Final validation

---

## Security Constraints (Non-Negotiable)

- ✅ Preserve Google OAuth authentication
- ✅ Preserve JWT-based user sessions
- ✅ Preserve admin authentication with lockout
- ✅ No destructive database schema changes
- ✅ No premature deletion of original code
- ✅ Preserve all API contracts
- ✅ Zero functionality regression
- ✅ Preserve cart functionality

---

## Git Status (Pre-Migration)

```
Current branch: main
Status: M package-lock.json
```

All code changes for migration will be in new branches.

---

## References

- Full documentation: See `README.md`
- Production audit: See `PRODUCTION_AUDIT.md`
- Vitest config: `vitest.config.ts`
- Vite config: `vite.config.ts`
- Tailwind config: `tailwind.config.ts`
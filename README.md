# 🧡 Swiggy Pool — Campus Group Ordering & Budget Bhai AI

> **Built for Swiggy "Food for Thought 2.0" Campus Hackathon**  
> *Order together. Pay less. One rider, one campus gate, zero delivery fees.*

**Swiggy Pool** is a mobile-first, glassmorphic web application designed for college hostels and university campuses. Students pool late-night cravings with hostel mates so delivery fees drop automatically (`₹49 → ₹32 → ₹19 → FREE`), bills split via 1-tap UPI, and **Budget Bhai** (an AI agent powered by **Swiggy MCP**) builds optimal meal carts from a student's exact budget and mood.

---

## 🎯 Problem & Solution

| Challenge on College Campuses | How Swiggy Pool Solves It |
| :--- | :--- |
| **High delivery fees** on small ₹100–₹150 solo student orders | **Dynamic Fee Dropping**: Delivery fee drops as hostel mates join (`4+ mates = FREE`) |
| **Awkward manual bill splitting** in hostel WhatsApp groups | **Auto Bill Split**: Toggle between *Itemized* or *Equal* split + 1-tap UPI settlement |
| **Decision fatigue on a tight budget** at 11:30 PM | **Budget Bhai AI (Swiggy MCP)**: Scans live menus & offers to build a cart under ₹150 |
| **Campus gate congestion** from 10 riders delivering 10 solo orders | **Batched Gate Drops**: One delivery partner drops 5+ tagged bags at Gate 2 / Hostel Lobby |

---

## ✨ Complete Feature Breakdown

### 1. 🏠 Campus Home (`/`)
- **Glassmorphic Sticky Navbar**: Shrinks and increases backdrop blur on scroll; includes an original **Swiggy Pool** wordmark, campus drop-point selector (*Boys Hostel 3, Campus Gate 2*, *Girls Hostel A, North Gate*, etc.), live Pool Cart badge, Dark Mode toggle, and **▶ Demo** launcher.
- **Interactive Hero**: Word-by-word animated headline (*"Order together. Pay less."*), live campus activity pill (*"128 students pooling right now"*), glass search bar, and floating food photography with mouse-move parallax.
- **Cuisine Carousel ("What's on your mind?")**: Horizontally scrollable circular cuisine chips (*Biryani, Pizzas, Momos, Burgers, South Indian, Chai & Samosa, Rolls, Thalis, Pasta, Healthy Bowls, Desserts, Cold Coffee*) that filter restaurants live.
- **Live Pools Preview & Student Offers**: Quick-join cards and student-ID verified promo banners (`NIGHTPOOL`, `HOSTEL100`, `EXAMCHAI`).
- **Filterable & Sortable Restaurant Grid**: 16 campus-friendly restaurants with Swiggy-style offer overlays, green rating badges, `PURE VEG` tags, working filter chips (*Ratings 4.2+*, *Pure Veg*, *Fast Delivery*, *Less than ₹150/person*, *Great Offers*), and sorting (*Relevance, Delivery Time, Rating, Cost*).

### 2. 🔥 Live Pool Board (`/pools`)
- **Real-Time Pool Cards**: Each card displays an animated SVG countdown ring (`Closes in 11:42`), spring-popping member avatar stack, progress bar toward `FREE` delivery, and a **FeeTicker** with rolling digits (`₹49 → ₹32 → ₹19 → FREE`) that fires a confetti burst when reaching `FREE`.
- **Live Campus Simulation**: Automatically simulates hostel mates joining pools every few seconds with glassmorphic toast notifications (plus a manual **Simulate Mate Join** button for demos).
- **Multi-Faceted Filters**: Filter by Hostel, Cuisine, Pure Veg, or Closing Soon (`< 7m`).
- **Start a Pool Modal**: Accessible native `<dialog>` modal to pick a restaurant, campus drop point, closing window (`10 / 15 / 25 mins`), and copy a shareable hostel invite link.

### 3. 🛒 Pool Detail & Auto Bill Split (`/pool/:id`)
- **Full Restaurant Menu**: Category tabs, Veg Only toggle, bestseller tags, and `ADD` buttons that morph into `+ / qty / -` steppers.
- **Sticky Pool Cart**: Groups items by hostel mate with color-coded initials, displays live pooled delivery fee & savings counter (*"Saved ₹49 by pooling"*), and itemized `Taxes & Packaging (5%)`.
- **Auto Bill Split (`BillSplit.tsx`)**: Switch between **Itemized** (*pay for what you ordered + shared fees*) and **Equal** split. Each member has a **Pay UPI** button opening a mock UPI sheet (*GPay / PhonePe / Paytm*) that flips their status chip to `Paid ✓`.

### 4. 🤖 Budget Bhai AI Agent (`/budget-bhai`)
- **Powered by Swiggy MCP**: Integrates with `/src/services/swiggyMcp.ts` (`searchRestaurants`, `getMenu`, `getOffers`, `buildCart`) and includes a **MCP Mode** toggle (*Mock Demo Safe* vs *Live Endpoint*).
- **Quick Prompt Chips**: *"₹150, veg, 2 people"*, *"Late night cravings under ₹200"*, *"Cheap protein meal"*, *"Birthday treat for 5 under ₹500"*.
- **Agentic UX**: Shows live thinking steps (*Searching restaurants → Scanning menu → Applying offers → Locking cart*), a **Budget Meter** bar that turns green when under budget, cascading meal cards, and **Add to Pool**, **Swap item**, and **Make it cheaper** actions.

### 5. 🍽️ Group Dineout (`/dineout`)
- Book squad tables for birthdays, farewells, and club dinners with **20%–25% Student ID discounts**, an interactive **Squad Table Seat Picker** (`2–10` seats), time-slot selection, auto-split toggle, and an animated Dineout confirmation ticket.

### 6. 🏆 Rewards & Hostel Leaderboard (`/rewards`)
- **Weekly Pool Streak**: Flickering flame animation and SVG progress ring (*"Pool 3 times this week to unlock Free Delivery"*).
- **Badge Collection**: *Night Owl*, *Pool Captain*, *Budget Boss*, and *Hostel Hero* with shine-sweep unlock effects.
- **Hostel vs Hostel Leaderboard**: Layout-animated ranking bars comparing pools completed and delivery trips saved across hostels, plus a **Pool Cashback Wallet**.

### 7. 🛵 Checkout & Live Campus Tracking (`/checkout`, `/track`)
- **Glass Checkout**: Drop-point summary, instant UPI split selection, and confetti order confirmation.
- **Live Campus Route Map**: Stylized SVG campus map showing a moving scooter icon traveling from *Campus Market* to *Gate 2 • Hostel 3*, paired with a 5-step batch timeline (*Pool closed → Restaurant preparing → Picked up → At Gate 2 → Delivered*) and batch impact pill (*"Delivering 5 orders in one trip • Saved 4 trips"*).

### 8. 📊 Impact Dashboard (`/impact`) — *For Judges*
- **Animated Count-Up KPIs**: AOV uplift (`+38%`), Orders per Pool (`4.7x`), Weekly Repeat Rate (`74%`), and Campus Trips & CO₂ Saved.
- **Interactive Charts (Recharts)**: *Delivery Cost per Student (Solo ₹49 vs Pooled ₹0–₹18)* area chart and *Peak Late-Night Pooling Slots* bar chart.
- **4-Week Campus Pilot Plan**: Concrete rollout blueprint (*1 Campus, 1 Drop Gate, Evening Slots, 4 Weeks*).

### 9. 🎬 Built-in Demo Mode (Press `D`)
- Press **`D`** anywhere (or click **▶ Demo** in the navbar) to launch an automated, narrated 6-step walkthrough across **Home → Pool Board (live join) → Budget Bhai → Pool Detail & Bill Split → Live Tracking → Rewards**, with Pause/Resume/Exit controls for effortless one-take screen recording.

---

## 📁 Detailed Project Structure

```text
SWIGGY/
├── index.html                        # Entry HTML, Figtree Google Font, color-scheme meta & FOUC-free theme script
├── package.json                      # Dependencies (React 19, Vite 8, Tailwind v4, Framer Motion, Zustand, Recharts)
├── vite.config.ts                    # Vite + @tailwindcss/vite + React plugin config
├── tsconfig.json / tsconfig.app.json # Strict TypeScript configuration (verbatimModuleSyntax enabled)
├── README.md                         # Project documentation
└── src/
    ├── main.tsx                      # React root mount
    ├── App.tsx                       # BrowserRouter, lazy-loaded routes, AnimatePresence page transitions, layout shell
    ├── index.css                     # Tailwind v4 imports, light/dark CSS variables, glassmorphism utilities, blob keyframes
    ├── styles/
    │   └── tokens.ts                 # Swiggy brand colors, glass tokens, typography & radii constants
    ├── types/
    │   └── index.ts                  # TypeScript interfaces (Restaurant, MenuItem, Pool, StudentUser, BudgetBhaiPlan, etc.)
    ├── data/
    │   └── mockData.ts               # 16 restaurants, menus, 12 students, 8 live pools, offers, badges, leaderboard & fee logic
    ├── services/
    │   └── swiggyMcp.ts              # Swiggy MCP service layer + Budget Bhai meal optimization engine
    ├── store/
    │   └── useAppStore.ts            # Zustand global state (theme, location, pools, cart, UPI split, toasts, streaks, demo mode)
    ├── components/
    │   ├── AmbientBackground.tsx     # Drifting warm orange/peach glassmorphism blobs & grain overlay
    │   ├── BillSplit.tsx             # Itemized vs Equal bill splitter + native <dialog> mock UPI payment sheet
    │   ├── BudgetMeter.tsx           # Animated budget progress bar with remaining ₹ indicator
    │   ├── ChatBubble.tsx            # Budget Bhai chat message bubble with thinking checklist & MCP tool tags
    │   ├── Countdown.tsx             # Live ticking SVG circular countdown ring
    │   ├── CuisineChip.tsx           # Circular food image chip with spring hover bounce
    │   ├── DemoModeController.tsx    # Keyboard ('D') triggered automated 6-step demo playback bar
    │   ├── FeeTicker.tsx             # Rolling-digit delivery fee counter with confetti burst at FREE
    │   ├── FoodImage.tsx             # Lazy-loaded food image with shimmer skeleton & SVG fallback
    │   ├── Footer.tsx                # Swiggy-style multi-column footer with quick links & app badges
    │   ├── GlassCard.tsx             # Reusable frosted glass card wrapper
    │   ├── Navbar.tsx                # Sticky glass navbar, location picker, dark mode toggle, cart badge & mobile bottom nav
    │   ├── PoolCard.tsx              # Live pool card with countdown, avatar stack, fee ticker & progress bar
    │   ├── RestaurantCard.tsx        # Swiggy-style restaurant card with offer gradient, rating badge & hover zoom
    │   ├── SwiggyLogo.tsx            # Original Swiggy Pool pin + ripple SVG wordmark
    │   └── ToastContainer.tsx        # Live glassmorphic toast notifications
    └── pages/
        ├── HomePage.tsx              # Campus Home (/)
        ├── PoolBoardPage.tsx         # Live Pool Board & Start Pool modal (/pools)
        ├── PoolDetailPage.tsx        # Restaurant Menu, Pool Cart & Bill Split (/pool/:id)
        ├── BudgetBhaiPage.tsx        # Budget Bhai AI Agent (/budget-bhai)
        ├── DineoutPage.tsx           # Group Dineout & Squad Seat Picker (/dineout)
        ├── RewardsPage.tsx           # Streaks, Badges & Hostel Leaderboard (/rewards)
        ├── CheckoutPage.tsx          # Glass UPI Checkout & Confirmation (/checkout)
        ├── TrackPage.tsx             # Live Campus Map & Batch Tracking (/track)
        └── ImpactPage.tsx            # Judges Impact & Unit Economics Dashboard (/impact)
```

---

## 🛠️ Tech Stack

- **Framework**: React 19 + TypeScript + Vite 8
- **Styling**: Tailwind CSS v4 + Custom Glassmorphism CSS (`backdrop-filter: blur(18px) saturate(160%)`) + Warm Charcoal Dark Mode
- **Animations**: Framer Motion + `canvas-confetti` + CSS Keyframes (respects `prefers-reduced-motion`)
- **State Management**: Zustand
- **Routing**: React Router v7 (with `React.lazy` route code-splitting)
- **Charts & Icons**: Recharts + Lucide React

---

## 🚀 Getting Started

### 1. Install & Run Locally
```bash
npm install
npm run dev
```
Open `http://localhost:5173/` in your browser.

### 2. Production Build
```bash
npm run build
npm run preview
```

### 3. Optional: Connect Live Swiggy MCP Endpoint
By default, `src/services/swiggyMcp.ts` runs in **Mock (Demo Safe)** mode so the hackathon demo never fails offline. To connect a live Swiggy MCP HTTP bridge, create a `.env` file in the project root:

```env
VITE_SWIGGY_MCP_URL=https://your-swiggy-mcp-bridge.example.com
VITE_SWIGGY_MCP_KEY=your-api-key
```
Then toggle **MCP Mode** to `Live Endpoint` inside the `/budget-bhai` header.

---

## 📦 Git Push Instructions (When Ready)

Once you have verified the app locally, you can stage, commit, and push to your repository:

```bash
git add .
git commit -m "feat: build Swiggy Pool campus hackathon prototype"
git push -u origin main
```

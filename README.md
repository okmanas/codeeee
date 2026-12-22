# FOODZO - Smart Food Ordering Management System

> **Client-Side Prototype** built exclusively with modern **HTML5, CSS3, and JavaScript (ES6+)**. Uses browser `LocalStorage` to deliver real-time data persistence, QR dine-in workflows, live kitchen ticketing, order tracking, and administrative controls without requiring Python, PHP, Flask, or MySQL.

---

## 🌟 Key Features & Workflow Architecture

### 1. Contactless QR-Based Dine-In Ordering
- **20 Unique Tables (Table 01 to Table 20)** with dedicated real-time generated QR codes powered by `qrcodejs`.
- Automatic table detection and preservation via URL query parameter (`?table=XX`), `LocalStorage`, and `sessionStorage`.
- Table session banner stays persistent across browsing, category switches, cart review, login/signup, and checkout.
- Downloadable PNG QR code images and a printable sheet (`window.print()` optimized) for physical restaurant placement.

### 2. Gourmet Digital Menu & Smart Filtering
- Comprehensive artisan menu seed: Wagyu sliders, Neapolitan sourdough pizza, smoked burrata, rack of lamb, Belgian lava dome, and smoked craft mocktails.
- Interactive category pills (Artisan Starters, Mains, Wood-Fired Pizza, Craft Burgers, Decadent Desserts, Craft Cocktails).
- Instant multi-condition search, dietary toggle (Veg 🌱 / Non-Veg 🥩), budget filters (<$15, $15-$25, $25+), and smart sorting.
- Interactive modal for custom kitchen instructions, prep time, calorie info, and quantity steppers.

### 3. Rule-Based Smart Recommendation Engine
- Dynamic pairings based on current cart contents (e.g. suggesting craft beverages or artisanal desserts when heavy mains/burgers are added).
- Best sellers and chef's specials prioritized automatically.

### 4. Kitchen Display System (KDS)
- 4-column live Kanban board: **Pending ⏳ ➔ Preparing 🔥 ➔ Ready 🔔 ➔ Served / Completed ✅**.
- Advance tickets seamlessly with instant synchronization back to the customer's Live Order Tracker.
- Simulated order injector button to test high-volume kitchen load.

### 5. Live Order Tracking & Confirmation
- Visual progress bar across all 4 kitchen states.
- Real-time event log with dynamic timestamps and estimated prep time counters.
- Built-in simulator controls on the tracker page to preview status transitions.

### 6. Full Administrative Suite
- **Analytics Dashboard**: Total simulated revenue, order count, occupied table ratio, and menu catalog stats.
- **Menu Management**: Full CRUD (Create, Read, Edit, Delete) for dishes with price, category, diet, prep time, and image controls.
- **Table Management**: Live status toggling (Available 🟢, Occupied 🔴, Reserved 🟡) for Table 01-20.
- **Order Registry**: Status updater and filterable registry.
- **Factory Reset**: One-click restore to default seed data.

---

## 🎨 Design System & Responsiveness

- **Color Palette**:
  - Cream Background: `#FFF9F2` & `#FFFCF7`
  - Foodzo Signature Orange: `#FF6B35`
  - Dark Charcoal: `#1E1E24`
  - Accent Gold & Forest Green: `#DDA15E` & `#2A9D8F`
- **Typography**: `Plus Jakarta Sans` for clean modern UI & `Playfair Display` for editorial culinary elegance.
- **Zero Horizontal Overflow**: Tested and responsive across **375px, 430px, 768px, 1024px, 1440px, and 1920px**.

---

## 📂 Project Structure

```text
Foodzo/
├── index.html                  # Customer Homepage & Bestsellers
├── css/
│   ├── style.css               # Global Design System, Reset, Typography & Layout
│   └── pages.css               # KDS, Admin, Tables, Wizard & Checkout styles
├── js/
│   ├── data.js                 # LocalStorage Database, Table & Cart Engine, Smart AI Rules
│   └── main.js                 # Global UI interactions, Navbar, Modals & Toast alerts
├── pages/
│   ├── menu.html               # Digital Menu with Search, Budget & Diet Filters
│   ├── qr-tables.html          # Tables 01-20 QR Generator, Simulator & Print Sheet
│   ├── cart.html               # Persistent Cart Review & Smart Upsells
│   ├── checkout.html           # Dine-In Table Binding & Simulated Payment
│   ├── order-confirmation.html # Order ID & Ticket Dispatch confirmation
│   ├── order-tracking.html     # Live Kitchen Status Tracker & Event Log
│   ├── kitchen.html            # Chef Kitchen Display System (KDS Kanban Board)
│   ├── admin.html              # Management Dashboard, Food CRUD & Table Ops
│   ├── login.html              # Simulated Auth, 1-Click Demo Profiles & Register
│   └── profile.html            # Customer Profile, Loyalty Points & Past Orders
└── images/                     # Reserved directory for assets
```

---

## 🚀 How to Run & Test

1. Open `index.html` directly in any modern web browser (Chrome, Edge, Safari, Firefox).
2. Or serve locally with any static web server:
   ```powershell
   npx serve .
   ```
3. To test QR Dine-In flow:
   - Navigate to **Dine-In QR Codes** (`pages/qr-tables.html`).
   - Click **"Simulate Scan (Dine-In)"** on any table (e.g. Table 04).
   - Notice the table tag is preserved across `menu.html?table=04`, `cart.html`, and `checkout.html`.
   - Place an order and open `pages/kitchen.html` in another tab to observe live status progression.

---

## 🔒 Simulation & Prototype Transparency Note
*All user accounts, passwords, transactions, receipts, and order statuses are purely simulated using browser `LocalStorage`. No real credit cards or financial data are processed, and no backend synchronization is claimed.*

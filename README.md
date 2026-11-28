# Memo — Order & Operations Management System

**Memo** is an internal order, pricing, payment, shipping, and operations management web application built with **Next.js and Supabase**, designed around Woosh's business workflows and financial tracking in Bangladeshi Taka (৳).

🔗 **Live Demo:** [memo-demo-phi.vercel.app](https://memo-demo-phi.vercel.app/)

---

## Overview

Memo centralizes order management, quotations, payments, shipping, email-based updates, financial reporting, and team access control in a single platform.

## Core Modules & Features

### 📊 Dashboard
- Real-time operational overview.
- Active orders.
- Awaiting advance payments.
- Orders in shipping.
- Orders requiring attention.
- Outstanding balances in BDT (৳).
- Six-stage order pipeline:
  `Enquiry → Quoted → Booked → Ordered → In Shipping → Delivered`
- Action queues:
  - Needs attention
  - Payments to verify
  - Balances due
  - Woosh emails to review

### 🧮 Calculator
- Pricing and cost calculation.
- Quote preparation.
- Order cost breakdown and pricing support.

### 📦 Orders
- End-to-end order lifecycle management.
- New order creation.
- Order management and tracking.
- Status tracking across the operational pipeline.

### 💳 Payments
- Payment logging.
- Payment verification queue.
- Database-enforced verification permissions.
- Payment verification restricted to Finance and Admin roles.

### 🚚 Shipping
- Shipment status monitoring.
- Fulfillment tracking.
- Shipping progress management.

### 📧 Woosh Emails
- Automated Gmail ingestion through a webhook.
- Integration using `woosh-gmail-script.gs`.
- Review incoming order and shipping status emails.
- Updates require review before being applied by default.

### 📈 Reports
- Business and financial reporting.
- Admin-only access.

### 📥 Import & Export
- Bulk data import.
- Spreadsheet export.
- Excel file support powered by `xlsx`.

### ⚙️ Settings & Admin
- System configuration.
- User management.
- Role management.
- Granular per-person permissions.
- Module-level and action-level access controls.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Frontend and application framework |
| Supabase | Database, authentication, storage, and access control |
| PostgreSQL | Relational database |
| Supabase Auth | Authentication and MFA |
| Gmail Apps Script | Email ingestion and webhook integration |
| Vercel | Application deployment |
| XLSX | Spreadsheet import/export |
| TypeScript / JavaScript | Application development |

---

## Security & Access Architecture

### Authentication
- Invite-only Supabase Email/Password authentication.
- Public sign-ups disabled.
- Optional Google OAuth authentication.
- TOTP Multi-Factor Authentication (MFA).

### Role-Based Access Control

| Role | Access |
|---|---|
| Admin | Full application access |
| Finance | Payment verification permissions |
| Other team members | Access based on assigned permissions |

### Granular Permissions
- Reports, Settings, and Admin are restricted to Admin users.
- Payment verification is restricted to Finance and Admin.
- Per-user module and action permissions can be managed through the Admin panel.
- Database-level guards enforce sensitive payment verification permissions.
- Admin users always retain full access.

---

# Setup & Deployment Guide

## Phase 1 — Core Setup (Supabase + Next.js)

### 1. Create a Supabase Project

Create a new project in [Supabase](https://supabase.com/).

Open the SQL Editor and execute:

```sql
supabase/schema.sql
```

Run the contents of the `schema.sql` file from the project repository.

### 2. Configure Authentication

Navigate to:

**Supabase Dashboard → Authentication → Providers**

#### Email Authentication
- Keep Email enabled.
- Turn **Allow new users to sign up** OFF.

#### Google OAuth (Optional)
- Enable Google authentication if required.

### 3. Enable MFA

Navigate to:

**Supabase Dashboard → Authentication → MFA**

Enable **TOTP (Time-based One-Time Password)** authentication.

### 4. Configure URL Settings

Navigate to:

**Supabase Dashboard → Authentication → URL Configuration**

Add your deployment and local development URLs.

| Configuration | URL |
|---|---|
| Production Site URL | `https://memo-demo-phi.vercel.app/` |
| Local Development | `http://localhost:3000` |

Ensure the required URLs are added to the allowed redirect URLs.

### 5. Create the First Admin

Navigate to:

**Supabase Dashboard → Authentication → Users → Add User**

1. Enter the admin email and password.
2. Enable **Auto Confirm User**.
3. Create the user.

Then execute the following SQL in the Supabase SQL Editor:

```sql
INSERT INTO profiles (id, name, role)
SELECT id, 'Your Name', 'admin'
FROM auth.users
WHERE email = 'you@gmail.com';
```

Replace:
- `Your Name` with the administrator's name.
- `you@gmail.com` with the administrator's email address.

### 6. Configure Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Configure the required environment variables:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

> ⚠️ **Security Warning:** Never expose the Supabase Service Role Key publicly, commit it to GitHub, or use it in client-side code.

### 7. Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application will be available at:

[http://localhost:3000](http://localhost:3000)

### 8. Deploy to Vercel

1. Push the project to GitHub.
2. Import the repository into [Vercel](https://vercel.com/).
3. Configure the required environment variables under:

   **Project Settings → Environment Variables**

4. Deploy the application.

---

## Phase 2 — Settings, Storage & Payment Guards

Execute the contents of:

```sql
supabase/schema2.sql
```

Run this file once in the Supabase SQL Editor.

This phase adds:

- System settings.
- Private file storage.
- Payment verification guards.
- Database-level payment access restrictions.

Install the spreadsheet dependency:

```bash
npm install xlsx
```

### Access Rules

- Reports → Admin only.
- Settings → Admin only.
- Admin panel → Admin only.
- Payment verification → Finance or Admin only.

---

## Phase 3 — Woosh Email Integration

### 1. Execute Database Schema

Run the contents of:

```sql
supabase/schema3.sql
```

Execute it once in the Supabase SQL Editor.

### 2. Configure Webhook Secret

Generate a random secret containing at least 32 characters.

Add the following environment variable to `.env.local`:

```env
WOOSH_WEBHOOK_SECRET=your_random_32_character_secret
```

Add the same variable to:

**Vercel → Project Settings → Environment Variables**

Redeploy the application after configuring the variable.

### 3. Configure Email Review Mode

Inside the application's Settings, verify that:

**Woosh Email Updates → Review First**

is enabled as the default mode.

### 4. Install Gmail Integration

Install and configure the Google Apps Script file:

```text
woosh-gmail-script.gs
```

Use the Woosh Gmail account and follow the Apps Script setup instructions included with the project.

Incoming emails will be ingested and made available for review before their updates are applied.

---

## Phase 4 — Per-Person Access Control

Execute the contents of:

```sql
supabase/schema4.sql
```

Run it once in the Supabase SQL Editor.

### Configure Team Permissions

1. Open the application.
2. Navigate to **Admin**.
3. Select the team member.
4. Click **Access**.
5. Configure the permitted modules and actions.
6. Save the permissions.

Permissions can be customized for individual team members.

Administrators always retain full access.

---

## Database Migration Summary

| File | Description |
|---|---|
| `supabase/schema.sql` | Core database schema and application foundation |
| `supabase/schema2.sql` | Settings, private storage, and payment verification guards |
| `supabase/schema3.sql` | Woosh email integration and webhook infrastructure |
| `supabase/schema4.sql` | Per-person granular access control |

> Execute each schema file in sequence and only once, unless the migration scripts are specifically designed to be rerun.

---

## Deployment Checklist

### Supabase
- [ ] Supabase project created.
- [ ] `schema.sql` executed.
- [ ] `schema2.sql` executed.
- [ ] `schema3.sql` executed.
- [ ] `schema4.sql` executed.
- [ ] Email authentication enabled.
- [ ] Public sign-ups disabled.
- [ ] TOTP MFA enabled.
- [ ] Redirect URLs configured.
- [ ] First Admin account created.

### Environment Variables
- [ ] Supabase Project URL configured.
- [ ] Supabase Anon Key configured.
- [ ] Supabase Service Role Key configured securely.
- [ ] Woosh Webhook Secret configured.

### Deployment
- [ ] Dependencies installed.
- [ ] Local application tested.
- [ ] GitHub repository connected to Vercel.
- [ ] Vercel environment variables configured.
- [ ] Production deployment completed.

### Woosh Email Integration
- [ ] Gmail Apps Script installed.
- [ ] Webhook configured.
- [ ] Email review mode enabled.
- [ ] Email ingestion tested.

### Access Control
- [ ] Admin access tested.
- [ ] Finance payment verification tested.
- [ ] Non-admin restrictions tested.
- [ ] Per-person permissions configured.

---

## Project Status

Memo is an internal operations management platform designed to streamline Woosh's workflows, centralize financial tracking, improve order visibility, and provide controlled access to business operations.

**Live Application:** [Memo](https://memo-demo-phi.vercel.app/)

---

<p align="center">
  Built to bring orders, payments, shipping, and operations into one place.
</p>

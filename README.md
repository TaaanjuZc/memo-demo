Memo (Next.js + Supabase)
Live App: https://memo-demo-phi.vercel.app/

About the Application
Memo is an internal order, pricing, payment, and operations management web application built with Next.js and Supabase (designed around Woosh workflows, tracking financials in Bangladeshi Taka ৳).

Core Modules & Features
Dashboard: High-level operational overview displaying real-time counters for Active orders, Awaiting advance, In shipping, Needs attention, and Outstanding balances (৳), alongside a 6-stage Order pipeline (Enquiry → Quoted → Booked → Ordered → In shipping → Delivered) and action queues (Needs attention, Payments to verify, Balances due, and Woosh emails to review).

Calculator: Pricing and cost calculation tool for preparing quotes and orders.

Orders & New order: End-to-end order lifecycle management, creation, and status tracking across pipeline stages.

Payments: Payment logging and verification queue with database-enforced access control (restricted strictly to Finance and Admin roles).

Shipping: Shipment status monitoring and fulfillment tracking.

Woosh emails: Automated Gmail ingestion via webhook (woosh-gmail-script.gs), allowing teams to review incoming order/status emails before applying updates (defaults to "Review first" mode).

Reports: Admin-only business and financial reporting.

Import / export: Bulk data transfer and spreadsheet export support (powered by xlsx).

Settings & Admin: Admin-only system configuration, user management, and granular per-person permission controls.

Security & Access Architecture
Authentication: Invite-only Supabase Email/Password authentication (public sign-ups disabled) with optional Google OAuth and TOTP Multi-Factor Authentication (MFA).

Role & Granular Permissions: Admin-only access for Reports, Settings, and Admin; Finance/Admin database guards for payment verification; and per-user feature toggles managed inside the Admin panel.

Setup & Deployment Guide
Phase 1: Core Setup (Supabase + Next.js)
Database Schema: Create a Supabase project, open the SQL Editor, and run supabase/schema.sql.

Authentication & MFA:

Go to Auth > Providers: Keep Email enabled and turn "Allow new users to sign up" OFF. (Optional: Enable Google).

Go to Auth > MFA: Enable TOTP.

URL Configuration: Go to Auth > URL Configuration and add your Vercel deployment URL (e.g., [https://memo-demo-phi.vercel.app/](https://memo-demo-phi.vercel.app/)) and http://localhost:3000 as the Site URL / redirect URLs.

Create First Admin:

Go to Auth > Users > Add user, enter an email and password, and enable Auto Confirm.

Run the following in the SQL Editor to assign the admin role:

SQL
insert into profiles (id, name, role)
select id, 'Your name', 'admin'
from auth.users
where email = 'you@gmail.com';
Environment Variables: Copy .env.example to .env.local and fill in your Project URL, anon key, and service role key (never share the service role key publicly).

Run & Deploy: Run npm install && npm run dev locally. On Vercel, add the same three environment variables under Project Settings > Environment Variables.

Phase 2: Settings, Storage & Payment Guards
Run supabase/schema2.sql once in the Supabase SQL Editor (adds settings, private file storage, and the payment-verification guard).

Run npm install again to install the xlsx dependency.

Access Rules: Reports, Settings, and Admin are restricted to admins. Payments can only be verified by Finance or Admin users (enforced at the database level).

Phase 3: Woosh Email Integration
Run supabase/schema3.sql once in the Supabase SQL Editor.

Add WOOSH_WEBHOOK_SECRET (any random 32+ character string) to .env.local and to Vercel's Environment Variables, then redeploy.

In the app's Settings, verify that "Woosh email updates" defaults to "Review first".

Install woosh-gmail-script.gs in the Woosh Gmail account (following the Apps Script setup steps).

Phase 4: Per-Person Access Control
Run supabase/schema4.sql once in the Supabase SQL Editor.

Open Admin in the app, click "Access" next to any team member, and select the specific modules and actions they are permitted to view or perform (Admins always retain full access).

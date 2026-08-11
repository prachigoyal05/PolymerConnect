# Goyal Polymer

[![CI](https://github.com/prachigoyal05/PolymerConnect/actions/workflows/ci.yml/badge.svg)](https://github.com/prachigoyal05/PolymerConnect/actions/workflows/ci.yml)

A production-style B2B platform for a polymer water-tank manufacturer, built to reflect how a real manufacturing business actually sells: no self-serve checkout, no online payments — customers build a quote list, submit a Request for Quote (RFQ), and the sales team negotiates and issues a priced, downloadable PDF quotation before an order is ever created.

## Stack

- **Backend:** Django REST Framework, PostgreSQL, JWT auth (`djangorestframework-simplejwt`), `xhtml2pdf` for quotation PDFs
- **Frontend:** React 19, Vite, Tailwind CSS 4, Framer Motion

## Core workflow

```
Browse products (no prices shown — "Price on Request")
  → Add items to a quote list (no totals)
    → Submit as an RFQ (company, delivery location, requirements)
      → Sales reviews, assigns, negotiates (internal notes, status tracking)
        → Sales prepares & sends a priced, versioned PDF quotation
          → Customer accepts or rejects
            → Order auto-created, tracked through fulfillment
```

Every status transition (RFQ and Order) is enforced server-side through an explicit transition map, not left to the client — see `backend/rfq/services.py` and `backend/orders/services.py`.

## Roles

- **Customer** — browses, builds a quote list, submits RFQs, reviews/accepts quotations, tracks orders.
- **Sales Executive** — works the RFQ queue, negotiates, prepares and sends quotations, updates order status.
- **Admin** — everything sales can do, plus product/category management (Django admin) and org-wide analytics.

Sales and Admin share one staff dashboard and a work-focused navigation (no public marketing nav); customers get the full storefront experience.

## Notable design decisions

- **No payment gateway.** Real B2B pricing is negotiated offline; a self-serve checkout would misrepresent how this business actually operates.
- **Price only exists inside a Quotation.** It's never derived from a product field, never shown while browsing, always manually entered by a sales executive after reviewing an RFQ.
- Role-based access is enforced via custom DRF permission classes; JWT carries a role claim and the frontend auto-refreshes expired access tokens.
- 40 backend tests cover the RFQ/Order state machines, permission boundaries, auth (registration/login/JWT role claim), and cart isolation between users (`backend/accounts/tests.py`, `backend/cart/tests.py`, `backend/rfq/tests.py`, `backend/quotations/tests.py`, `backend/orders/tests.py`).

## Running locally

**Backend**
```
cd backend
./venv/Scripts/python.exe manage.py runserver 127.0.0.1:8010
```

**Frontend**
```
cd frontend
npm install
npm run dev
```

Requires a `backend/.env` with `SECRET_KEY`, `DEBUG`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT` (see `backend/.gitignore` — this file is never committed).

## Tests

```
cd backend
./venv/Scripts/python.exe manage.py test accounts cart rfq quotations orders
```

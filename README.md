# SofaShop (Sofa Three)

A production-ready furniture store: the **SofaShop storefront** (Next.js) driven by the
**Laravel admin + API backend** and a dedicated MySQL database named **`sofa_three_DB`**.

Everything on the storefront is read from the database, so anything an admin creates,
changes or deletes in the admin panel appears on the shop immediately.

```
sofa-three/
├── frontend/          Next.js 14 storefront + admin panel
│   ├── src/app/       storefront pages (unchanged design) + /admin + /pages/[slug]
│   ├── src/components/ storefront components + admin/ + ui/ + store/ + pages/
│   ├── src/context/   StorefrontContext, AuthContext, CartContext
│   ├── src/lib/       API client, mappers, admin session helpers
│   ├── src/data/      products.ts - the catalogue seed the backend keeps in sync
│   └── public/        product images, category images, uploads
├── backend/           Laravel 13 API + admin panel backend
│   ├── app/Http/Controllers/  ApiController, ContentController, CustomerController
│   ├── app/Services/          StoreService, CmsService, CustomerTokenService
│   ├── database/              schema dump + migrations
│   └── routes/api.php         every endpoint
└── .gitignore
```

## Requirements

| Tool | Version used |
| --- | --- |
| PHP | 8.3+ (8.5 tested) with `pdo_mysql`, `mbstring`, `openssl`, `fileinfo`, `gd` |
| Composer | 2.x |
| Node.js | 18+ (20 tested) |
| MySQL | 8.0+ |

## 1. Database

The store data lives in MySQL. The schema is committed as
`backend/database/sofa_two.sql` (a `mysqldump` of the source database).

```bash
# create the database
mysql -h 127.0.0.1 -P 3309 -u root -e "CREATE DATABASE sofa_three_DB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# load schema + data
mysql -h 127.0.0.1 -P 3309 -u root sofa_three_DB < backend/database/sofa_two.sql
```

You can also let the backend create it for you:

```bash
cd backend && php artisan db:create
```

The dump contains every table the shop uses (34 tables). `store_documents` holds the live
store document (`admin`, `catalog`, `orders`) and `cms_documents` holds the CMS content
(homepage sections, navigation, footer, theme, banners, campaigns, badges, page content).

> The original `sofa_two` database is never touched: the backend is pointed at
> `sofa_three_DB` through `DB_DATABASE` in `backend/.env`.

## 2. Backend

```bash
cd backend
composer install
cp .env.example .env          # already present if you copied the folder
php artisan key:generate      # only if APP_KEY is empty
```

Edit `backend/.env`:

```dotenv
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3309
DB_DATABASE=sofa_three_DB
DB_USERNAME=root
DB_PASSWORD=

APP_NAME="Sofa Three"
APP_URL=http://localhost:8000
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
ADMIN_TOKEN=change-me-to-a-long-random-secret
```

`ADMIN_TOKEN` is the HMAC secret used to sign admin API tokens. Change it before deploying.

Start the API:

```bash
cd backend
php artisan serve --host=127.0.0.1 --port=8000
# or, from the frontend folder:  npm run dev:api
```

Useful commands:

```bash
php artisan migrate --force      # no-op on an imported database
php artisan store:import         # import backend/data/*.json into store_documents
php artisan cms:import           # import backend/data/cms.json into cms_documents
php artisan db:create            # create the configured database
composer export:db              # bundle the live data + media into a zip
```

## 3. Frontend

```bash
cd frontend
npm install
cp .env.example .env.local      # already present
```

`frontend/.env.local`:

```dotenv
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Start the storefront + admin panel:

```bash
cd frontend
npm run dev                     # http://localhost:3000
```

## 4. Run it

Two terminals:

```bash
# terminal 1 - API
cd backend && php artisan serve --host=127.0.0.1 --port=8000

# terminal 2 - storefront + admin
cd frontend && npm run dev
```

| URL | What |
| --- | --- |
| http://localhost:3000 | storefront |
| http://localhost:3000/admin | admin panel |
| http://localhost:3000/pages/shipping-policy | CMS pages created in the admin panel |

Admin sign-in (from the imported data): **admin@gmail.com / admin@123** - change it in the
admin panel under *Profile*.

## Production build

```bash
cd frontend && npm run build && npm run start
cd backend && php artisan config:cache && php artisan route:cache && php artisan view:cache
```

Serve `backend/public` with PHP-FPM/Apache and `frontend/.next` with `npm run start`.
Point `NEXT_PUBLIC_API_URL` at the public API URL.

## API

Public endpoints (no token):

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/health` | health check |
| GET | `/api/storefront` | the whole published storefront in one payload |
| GET | `/api/products` | list (`?search=`, `?category=`, `?collection=`) |
| GET | `/api/products/{slug}` | one product |
| GET | `/api/categories` · `/api/collections` | taxonomies |
| GET | `/api/pages` · `/api/pages/{slug}` | CMS pages |
| GET | `/api/reviews` · `/api/flash-sale` | approved reviews, flash-sale ids |
| POST | `/api/orders` | place an order |
| POST | `/api/contact` · `/api/reviews` | contact form, customer review |
| POST | `/api/promo-codes/validate` | discount code |
| POST | `/api/register` · `/api/login` | customer accounts |
| POST | `/api/newsletter` | subscribe |

Customer endpoints (`Authorization: Bearer <token>`):

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/account` | profile + the customer's orders |
| PATCH | `/api/account` | update name / email / phone |
| POST | `/api/account/password` | change password |
| POST | `/api/logout` | revoke the token |

Admin endpoints (`Authorization: Bearer <admin token>`): everything under `/api/admin/*` -
products, categories, collections, orders, customers, reviews, admins, posts, pages, media,
messages, deals, promo codes, attributes, specifications, dashboard stats, website settings
and the CMS content documents (homepage sections, navigation, footer, theme, banners,
campaigns, badges, page content) with draft / publish / discard.

## How the storefront stays in sync

* `src/app/layout.jsx` fetches `/api/storefront` **on the server**, so the HTML already
  contains the products, categories and pages an admin manages (good for SEO and for the
  first paint).
* `StorefrontContext` hands that payload to every component. The mappers in
  `src/lib/storefront.js` convert the API shapes into the shapes the components already
  expected, so the markup and CSS of the storefront are unchanged.
* The browser talks to the API through the `/api-proxy/*` rewrite in `next.config.mjs`, so
  no CORS pre-flight is needed.

## Testing

```bash
cd frontend && npm run typecheck && npm run lint
cd backend  && php artisan test
```

## Notes

* The admin panel lives under `src/app/admin` and `src/components/admin`. It brings its
  own Tailwind palette, applied only inside `body:has([data-admin-shell])`
  (`src/app/admin/admin.css`), so it cannot change the storefront's colours, radii, fonts
  or shadows.
* `src/data/products.ts` is the catalogue seed. The backend rewrites it whenever products,
  categories, collections or settings change (`StoreService::syncStorefront`).
* Product media uploaded in the admin panel is written to `frontend/public/uploads` and is
  served by Next.js.
* The cart is kept in the browser (`localStorage`); the order itself is created server side
  through `POST /api/orders`.

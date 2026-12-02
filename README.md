# Sunny Family Band

Static-exported Next.js site for Sunny Family Band, with English (`/`) and
Croatian (`/hr/`) pages and a PHP booking endpoint.

## Local development

Install the existing npm dependencies, then run the frontend:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) or
[http://localhost:3000/hr/](http://localhost:3000/hr/).

The PHP endpoint can be run separately with PHP 8.3 or later:

```bash
php -S 127.0.0.1:8000 -t server/public
```

This serves the endpoint at `http://127.0.0.1:8000/booking.php`. The endpoint
loads its private dependencies and mail configuration from `server/`, so set up
the local PHP configuration and writable rate-limit storage before testing it.
Do not commit SMTP credentials.

The frontend submits to `/api/booking.php`. The Next.js development server no
longer proxies that URL; static exports do not support rewrites. To test the
form end to end locally, use a local Apache/Nginx virtual host or another
same-origin reverse proxy that serves the frontend on port 3000 and forwards
`/api/booking.php` to `http://127.0.0.1:8000/booking.php`. Calling the PHP
endpoint directly is also possible, but a separate port is a different browser
origin and does not by itself integrate with the form.

## Build and static hosting

Build the static site with:

```bash
npm run build
```

The npm `postbuild` step removes `.DS_Store` files from the export, including
nested asset directories. Use `npm run build` so this cleanup runs before
uploading the generated files.

Preview the completed export locally using the existing PHP installation:

```bash
npm start
```

Open `http://127.0.0.1:3000/` or `http://127.0.0.1:3000/hr/`.
This command serves `out/` with PHP's development server; it does not start
Next.js or provide `/api/booking.php`. Booking integration still requires the
same-origin setup described above. Use Apache/Nginx or your hosting provider's
web server for production, rather than PHP's development server.

Next.js writes the export to `out/`. Upload the **contents** of that directory
to the public document root. The root route is generated at `/`; the Croatian
route is generated at `/hr/`. Configure the web server to serve each directory's
`index.html` when a route ends in `/`.

Deploy the PHP endpoint separately at `/api/booking.php`. Keep the rest of the
PHP application, Composer dependencies, mail configuration, and rate-limit
storage outside the public document root. The endpoint expects its private
application directory at the path derived by `server/public/booking.php`;
ensure the hosting layout matches that expectation and the storage directory
is writable by PHP. Do not upload the whole `server/` directory into the public
root.

## Initial production deployment

Production origin: `https://sunny-family-band.from-split.com`.
The current canonical URLs, language alternates, Open Graph metadata,
`sitemap.xml`, and `robots.txt` already use this origin. Deploy at the domain
root, not a subdirectory. Node.js is needed to build, but not on the host.

### Build and upload

Run `npx tsc --noEmit`, `npm run lint`, `npm test`, and `npm run build`.
If Turbopack cannot build in your environment, use
`npm run build -- --webpack`; this also runs the export cleanup. The build
needs access to Google Fonts; the resulting font files are hosted locally
under `_next/` and do not need Google Fonts access at runtime.

Upload **all contents of `out/`**, preserving names and subdirectories,
to the domain's document root. The verified export contains:

- Directories: `_next/`, `hr/`, `images/`, `audio/`, `404/`, `_not-found/`.
- Files: `index.html`, `index.txt`, `404.html`, `favicon.ico`, `robots.txt`,
  `sitemap.xml`, `__next.!KGVuKQ.__PAGE__.txt`, `__next._full.txt`,
  `__next._tree.txt`, `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`,
  `window.svg`.

Keep all generated `.txt` payloads, including those inside subdirectories:
Next.js uses them for navigation. Future builds may change generated names;
the rule is to upload the entire export, including `_next/` font/JS/CSS assets.
Do not upload `.next/`, `node_modules/`, `.git/`, source code, or local env files.

The Hero uses `images/band-hero-optimized.webp` (1920×1440, quality 85),
generated from the original 4032×3024 WebP using the already installed Sharp.
Both original Hero images remain unchanged. The originals are still copied
into `out/images/`, but the page requests only the optimized version.

### PHP placement (required separately from `out/`)

The production hosting layout, as displayed in FileZilla, is:

```text
/
├── sunny-band-private/             # outside every publicly served directory
│   ├── send-booking.php            # from server/send-booking.php
│   ├── rate-limit.php              # from server/rate-limit.php
│   ├── vendor/                     # complete locked Composer dependencies
│   ├── config.local.php            # private production configuration
│   └── storage/                    # writable by the PHP worker
└── www/
    └── sunny-family-band.from-split.com/  # document root
        ├── ...all contents of out/...
        └── api/
            └── booking.php         # from server/public/booking.php
```

Upload the static export to `www/sunny-family-band.from-split.com/` and the
handler to its `api/booking.php`. The production handler resolves the private
directory as `dirname(__DIR__, 3) . '/sunny-band-private'`: from `api/`, it
ascends through the domain directory and `www/` to their parent. The private
directory is a sibling of `www/`, not of the domain's document root.
FileZilla's `/` may represent the account root rather than the server's
filesystem root; this relative directory structure must remain the same.
PHP `open_basedir` restrictions must allow access to the private directory.
The local `cli-server` branch still loads private files from `server/`.
Keep the same-domain URL `/api/booking.php`; there is no CORS or Next.js proxy
requirement. For this path fix, replace only the deployed handler; preserve
the existing private SMTP configuration, dependencies and storage.

Install dependencies from `server/composer.lock` in a deployment staging
copy of `server/`, using `composer install --no-dev --prefer-dist
--optimize-autoloader`, then upload its complete `vendor/` directory.
Alternatively, for a fresh deployment, copy `server/composer.json` and
`server/composer.lock` to the private directory and run that command there
if Composer is available on the server. Do not run `composer update`. Composer is not
required on the host when a complete vendor directory is uploaded.
Do not upload `test-mail.php`, local storage records, or development files.

### Private mail configuration and server requirements

Create `sunny-band-private/config.local.php` returning this array; replace
placeholders privately, never in the public export or repository:

```php
<?php
return [
    'smtp_host' => 'SMTP_HOST',
    'smtp_port' => 587,
    'smtp_username' => 'SMTP_USERNAME',
    'smtp_password' => 'SMTP_PASSWORD',
    'from_email' => 'VERIFIED_SENDER_EMAIL',
    'from_name' => 'Sunny Family Band',
    'to_email' => 'BOOKING_RECIPIENT_EMAIL',
];
```

No environment variables are currently read by the booking code; these seven
array keys are required. The implementation uses authenticated SMTP with
STARTTLS (normally port 587), not implicit TLS on port 465. Use the provider's
approved SMTP service, sender identity and credentials. Confirm outbound SMTP
is permitted and certificates validate against the server CA trust store.
Configure SPF/DKIM and, where applicable, DMARC through the email provider.
Never disable TLS verification. The local configuration is ignored by Git;
it must not be copied blindly to production.

- PHP **8.3 or later within PHP 8.x**, matching `composer.json` (`^8.3`).
  Local syntax/platform checks used PHP 8.5.10; confirm the hosting PHP version
  with `composer check-platform-reqs --no-dev` in the private directory.
- Extensions: `ctype`, `filter`, `hash` (locked PHPMailer requirements),
  `openssl` (STARTTLS), and PHP's standard JSON, PCRE and date support.
  `mbstring` is recommended for multibyte handling; it is not a locked
  Composer requirement. No database or PHP cURL extension is needed.
- `storage/` must exist, support `flock`, and allow PHP to create/update
  `booking-rate.json`. Start with an empty directory; the handler creates
  the file. Restrict configuration and storage permissions to the account
  and PHP worker; do not use world-writable permissions.
- Disable public PHP error display (`display_errors=Off`), enable private
  error logging (`log_errors=On`), and keep logs outside the document root.
  Ensure `post_max_size` permits a 20,000-byte request plus multipart overhead.
- The browser aborts after 60 seconds. SMTP connection/socket timeout is
  20 seconds; the SMTP response time limit is also 20 seconds (PHPMailer
  doubles that limit for the final DATA response). These are per-operation
  limits, not an overall delivery deadline. A browser timeout cannot cancel
  an email already accepted by SMTP; delivery may be unconfirmed. The existing
  localized error text reflects that uncertainty and the form is re-enabled.
- Rate limits are one attempt per IP per 60 seconds and 30 total attempts
  per hour, including failed SMTP attempts. If hosting sits behind a proxy,
  verify `REMOTE_ADDR` identifies the visitor; otherwise visitors share a limit.

### Web server behavior

Enable HTTPS for the exact production hostname and redirect HTTP to HTTPS
using the hosting panel. Serve directory `index.html` for `/` and `/hr/` and
preserve the trailing slash. Execute `/api/booking.php` as PHP, never as a
static download. Serve generated `.txt` payloads, `.webp`, fonts, CSS, JS and
MP3 files normally; allow byte-range requests for audio seeking. Do not use
a catch-all SPA rewrite to `index.html`, or rewrite `/api/` to the frontend.

On Apache hosting, these directives express the required static index and
404 behavior if they are not already configured by the provider:

```apache
DirectoryIndex index.html
ErrorDocument 404 /404.html
```

No custom Next.js rewrite is needed. A nonexistent path should return HTTP
404 with the exported error page. Use short/revalidated caching for HTML and
navigation payloads so repeat deployments do not combine stale pages with
new assets; `_next/static/` assets have hashed names and can be cached longer.

### Release gates and verification scope

The static export is complete for the frontend, including both languages,
metadata, sitemap, robots, images, fonts, audio and client media code. It
**does not include the PHP endpoint, Composer dependencies, private mail
configuration or writable storage**. Uploading only `out/` leaves Booking
unavailable.

Before opening the release, confirm the hosting filesystem layout, PHP and
extensions, private configuration, storage permissions, outbound STARTTLS,
HTTPS and endpoint execution. These are deployment prerequisites; live
server settings and email delivery have not been tested or changed here.
A controlled delivery test with the site owner is still required to confirm
production SMTP acceptance and inbox delivery; no real email was sent during
preparation.

After upload, check `/` and `/hr/`, switching languages, canonical/hreflang
links, `/robots.txt`, `/sitemap.xml`, an unknown path (404), audio playback and
seeking, YouTube playback and interaction between media players. A GET to
`/api/booking.php` must return JSON with HTTP 405 and `Allow: POST` without
sending mail. Test validation only with deliberately invalid data until an
actual delivery test is authorized. Also check feedback focus and the
BackToTop button on a mobile device with safe-area insets.

Local verification covers TypeScript, ESLint, 21 existing unit tests,
PHP syntax/platform checks, 16 isolated handler cases with a stub mail
transport, and inspection of the production export. It does not replace
browser/device testing or production SMTP verification. Stash `stash@{0}`
was inspected and its requested changes restored selectively; it remains
unchanged. No commits, pushes or server changes were performed.

Optional later improvements, without blocking this release: responsive
image variants, excluding unused source images from the upload, and automated
browser coverage for the form and mobile safe-area behavior.

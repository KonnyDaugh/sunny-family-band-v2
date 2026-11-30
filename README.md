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

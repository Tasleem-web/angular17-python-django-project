# E-commerce API

Configure the Django secret key and MySQL connection with environment variables:

- `DJANGO_SECRET_KEY`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`
- `DB_HOST` (defaults to `127.0.0.1`)
- `DB_PORT` (defaults to `3306`)

The built-in secret key fallback is for local development only. Set `DJANGO_SECRET_KEY`
to a private value before deploying.

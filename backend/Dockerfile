# Same Python version CI already pins (backend/venv runs 3.14.2 locally,
# but 3.13 is what's verified against prebuilt wheels on a fresh Linux box).
FROM python:3.13-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8010

# migrate + collectstatic run here, not at build time, because they need
# SECRET_KEY/DB_* from the environment docker-compose injects at container
# start — those aren't available yet during `docker build`. `exec` before
# gunicorn replaces the shell process so gunicorn receives SIGTERM directly
# and `docker stop` shuts it down promptly instead of waiting out a timeout.
CMD ["sh", "-c", "python manage.py migrate --noinput && python manage.py collectstatic --noinput && exec gunicorn config.wsgi:application --bind 0.0.0.0:8010"]

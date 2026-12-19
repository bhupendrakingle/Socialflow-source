#!/usr/bin/env bash
# SocialFlow installer: run on the server as root.
#
#   curl -fsSLO https://raw.githubusercontent.com/bhupendrakingle/socialflow-source/main/deploy/install.sh
#   sudo bash install.sh <image-tag>
#
# <image-tag> is a commit sha from the "Build SocialFlow image" workflow
# (default: latest). Safe to run again: it never overwrites an existing .env.
set -euo pipefail

TAG="${1:-latest}"
DIR=/opt/socialflow
DOMAIN="${DOMAIN:-social.transformics.co.in}"
RAW=https://raw.githubusercontent.com/bhupendrakingle/socialflow-source/main

say() { printf '\n== %s\n' "$*"; }

[ "$(id -u)" = 0 ] || { echo "Run as root (sudo bash install.sh)"; exit 1; }
command -v docker >/dev/null || { echo "Docker is not installed"; exit 1; }
docker compose version >/dev/null || { echo "Docker Compose v2 is missing"; exit 1; }

say "1. Checking resources"
MEM_GB=$(awk '/MemTotal/ {printf "%d", $2/1024/1024}' /proc/meminfo)
AVAIL_GB=$(awk '/MemAvailable/ {printf "%d", $2/1024/1024}' /proc/meminfo)
DISK_GB=$(df -BG --output=avail / | tail -1 | tr -dc '0-9')
echo "RAM total ${MEM_GB} GB, available ${AVAIL_GB} GB; free disk ${DISK_GB} GB"
if [ "$AVAIL_GB" -lt 5 ] || [ "$DISK_GB" -lt 30 ]; then
  echo "SocialFlow needs about 5 GB free RAM and 30 GB free disk."
  [ "${FORCE:-0}" = 1 ] || { echo "Stopping. Use a bigger server, or FORCE=1 to continue anyway."; exit 1; }
fi
for port in 4007 8088 7233; do
  if ss -ltn | awk '{print $4}' | grep -q ":$port\$"; then
    echo "Port $port is already in use; edit $DIR/docker-compose.yml before starting."; exit 1
  fi
done

say "2. Files in $DIR"
mkdir -p "$DIR" /opt/backups
cd "$DIR"
curl -fsSL "$RAW/deploy/docker-compose.yml" -o docker-compose.yml
mkdir -p dynamicconfig
curl -fsSL "$RAW/dynamicconfig/development-sql.yaml" -o dynamicconfig/development-sql.yaml
sed -i "s#ghcr.io/bhupendrakingle/socialflow:latest#ghcr.io/bhupendrakingle/socialflow:${TAG}#" docker-compose.yml
sed -i "s#social.transformics.co.in#${DOMAIN}#g" docker-compose.yml

if [ ! -f .env ]; then
  cat > .env <<EOF
# SocialFlow secrets. Keep this file private; never commit it.
JWT_SECRET=$(openssl rand -hex 32)
POSTGRES_PASSWORD=$(openssl rand -hex 24)
# Transformics staff who may create client workspaces (comma-separated)
WORKSPACE_ADMIN_EMAILS=

# Email for invites and password resets (resend, ses or nodemailer)
#EMAIL_PROVIDER=resend
#EMAIL_FROM_ADDRESS=social@transformics.co.in
#EMAIL_FROM_NAME=SocialFlow
#RESEND_API_KEY=

# Social network apps (add as each is approved)
#LINKEDIN_CLIENT_ID=
#LINKEDIN_CLIENT_SECRET=
#FACEBOOK_APP_ID=
#FACEBOOK_APP_SECRET=
#YOUTUBE_CLIENT_ID=
#YOUTUBE_CLIENT_SECRET=
#X_API_KEY=
#X_API_SECRET=
EOF
  chmod 600 .env
  echo "Created $DIR/.env with new secrets"
else
  echo "Keeping existing $DIR/.env"
fi

say "3. Pulling image ghcr.io/bhupendrakingle/socialflow:${TAG}"
if ! docker compose pull; then
  echo "Pull failed. The image is private: log in once with a GitHub token that has read:packages:"
  echo "  echo <TOKEN> | docker login ghcr.io -u bhupendrakingle --password-stdin"
  exit 1
fi

say "4. Starting"
docker compose up -d
sleep 20
docker compose ps

say "5. Backups"
CRON=/etc/cron.d/socialflow-backup
if [ ! -f "$CRON" ]; then
  echo '30 2 * * * root docker exec postiz-postgres pg_dump -U socialflow postiz-db-local | gzip > /opt/backups/socialflow-$(date +\%F).sql.gz && find /opt/backups -name "socialflow-*.sql.gz" -mtime +14 -delete' > "$CRON"
  echo "Nightly backup at 02:30 to /opt/backups (14 days kept)"
fi

say "6. HTTPS (do this once)"
if command -v caddy >/dev/null; then
  echo "Add to the Caddyfile, then: systemctl reload caddy"
  echo "  ${DOMAIN} {"
  echo "    reverse_proxy 127.0.0.1:4007"
  echo "  }"
else
  echo "Nginx server block (then: certbot --nginx -d ${DOMAIN}):"
  echo "  server { server_name ${DOMAIN}; client_max_body_size 500M;"
  echo "    location / { proxy_pass http://127.0.0.1:4007; proxy_http_version 1.1;"
  echo "      proxy_set_header Upgrade \$http_upgrade; proxy_set_header Connection upgrade;"
  echo "      proxy_set_header Host \$host; proxy_set_header X-Forwarded-Proto \$scheme; } }"
fi

say "Done. Next: open https://${DOMAIN}, sign up as the first user, then make that user platform admin:"
echo "  docker exec -it postiz-postgres psql -U socialflow postiz-db-local -c \"UPDATE \\\"User\\\" SET \\\"isSuperAdmin\\\" = true WHERE email = 'YOUR@EMAIL';\""

#!/usr/bin/env bash
# Pull the latest code and reload the site with no downtime. Run on the server:
#   bash /var/www/travelanzotravel/deploy/deploy.sh
set -euo pipefail

APP_DIR="${APP_DIR:-/var/www/travelanzotravel}"
cd "$APP_DIR"

git pull --ff-only
npm ci
npm run build
pm2 reload travelanzotravel
pm2 save

echo "Deployed $(git rev-parse --short HEAD)"

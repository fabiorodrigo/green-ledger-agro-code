#!/bin/bash
# Publishes the test copy at novo.greenledger.eco.br. Run as root on the VPS,
# after the DNS record exists and the gl-site container is up.
# The platform's Nginx is only reloaded, and only if it accepts the new file.
set -euo pipefail
HOST=novo.greenledger.eco.br
HERE=$(cd "$(dirname "$0")" && pwd)
CONF=/opt/greenledger/infra/nginx/extra/novo.conf
IP=187.77.52.166
fail() { echo "ERROR: $1" >&2; exit 1; }

[ "$(docker inspect -f '{{.State.Health.Status}}' gl-site 2>/dev/null)" = healthy ] || fail "gl-site is not healthy"
getent ahostsv4 "$HOST" | grep -q "^$IP " || fail "$HOST does not point to $IP yet"

certbot certonly --webroot -w /opt/greenledger/certbot/webroot -d "$HOST" \
  --non-interactive --agree-tos --keep-until-expiring \
  --deploy-hook "docker exec gl-nginx nginx -s reload"

[ ! -f "$CONF" ] || cp "$CONF" /tmp/novo.conf.previous
install -m 0644 "$HERE/novo.conf" "$CONF"
if ! docker exec gl-nginx nginx -t; then
  if [ -f /tmp/novo.conf.previous ]; then cp /tmp/novo.conf.previous "$CONF"; else rm -f "$CONF"; fi
  fail "Nginx rejected novo.conf — removed, platform untouched"
fi
docker exec gl-nginx nginx -s reload
for _ in $(seq 1 15); do
  if curl -sI --max-time 5 --resolve "$HOST:443:127.0.0.1" "https://$HOST/" | grep -qi '^x-robots-tag: noindex'; then
    echo "Site copy is up: https://$HOST"; exit 0
  fi
  sleep 1
done
fail "https://$HOST is not answering"

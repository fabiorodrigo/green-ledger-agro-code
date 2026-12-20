#!/bin/bash
# Moves greenledger.eco.br to this VPS. Run as root BEFORE changing the DNS:
# it waits for both records, then issues the certificate and publishes at once.
# The platform's Nginx is only reloaded, and only if it accepts the new file.
set -euo pipefail
HOST=greenledger.eco.br
NS=ns1.dns-parking.com
IP=187.77.52.166
HERE=$(cd "$(dirname "$0")" && pwd)
CONF=/opt/greenledger/infra/nginx/extra/site.conf
WAIT_HOURS=${WAIT_HOURS:-48}
fail() { echo "ERROR: $1" >&2; exit 1; }

[ "$(docker inspect -f '{{.State.Health.Status}}' gl-site 2>/dev/null)" = healthy ] || fail "gl-site is not healthy"
echo "Waiting for $HOST and www.$HOST to point to $IP"
limit=$(( $(date +%s) + WAIT_HOURS * 3600 ))
until [ "$(dig +short "$HOST" A @$NS)" = "$IP" ] && [ "$(dig +short "www.$HOST" A @$NS | tail -1)" = "$IP" ]; do
  [ "$(date +%s)" -lt "$limit" ] || fail "DNS did not change in $WAIT_HOURS hours"
  sleep 10
done
echo "DNS changed"

issued=""
for _ in 1 2 3; do
  if certbot certonly --webroot -w /opt/greenledger/certbot/webroot --cert-name "$HOST" -d "$HOST" -d "www.$HOST" \
    --non-interactive --agree-tos --keep-until-expiring \
    --deploy-hook "docker exec gl-nginx nginx -s reload"; then issued=1; break; fi
  sleep 60
done
[ -n "$issued" ] || fail "certificate not issued"

previous=""
if [ -f "$CONF" ]; then previous=$(cat "$CONF"); fi
install -m 0644 "$HERE/site.conf" "$CONF"
if ! docker exec gl-nginx nginx -t; then
  if [ -n "$previous" ]; then printf '%s\n' "$previous" > "$CONF"; else rm -f "$CONF"; fi
  fail "Nginx rejected site.conf — undone, platform untouched"
fi
docker exec gl-nginx nginx -s reload
for _ in $(seq 1 15); do
  if curl -s --max-time 5 --resolve "$HOST:443:127.0.0.1" "https://$HOST/" | grep -q '/og-image.png'; then
    echo "Site is up: https://$HOST"; exit 0
  fi
  sleep 1
done
fail "https://$HOST is not answering with the site"

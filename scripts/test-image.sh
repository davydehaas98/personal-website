#!/usr/bin/env bash
# Builds the image and tests it as the cluster runs it, so a base image or nginx.conf change is tested before it can
# merge: read-only, no capabilities, uid 101.
set -euo pipefail

docker build --tag site .
docker run --detach --name site --publish 8080:8080 --read-only --tmpfs /tmp --cap-drop ALL --user 101:101 site
trap 'docker logs site' EXIT

url=http://localhost:8080
curl --silent --show-error --retry 10 --retry-delay 1 --retry-all-errors --output /dev/null "$url/"
page="$(curl --fail --silent --show-error "$url/")"
grep -q '<h1' <<< "$page"
asset="$(grep -o '/static/[^"]*\.js' <<< "$page" | head -n 1)"

status() { curl --silent --output /dev/null --write-out '%{http_code} %header{location}' "$url$1"; }
header() { curl --fail --silent --show-error --head "$url$1" | tr -d '\r' | grep -i "^$2:"; }

[ "$(status /about)" = '301 /#home' ]
[ "$(status /nope)" = '404 ' ]
header / cache-control | grep -q 'no-cache, no-transform'
header "$asset" cache-control | grep -q 'immutable'

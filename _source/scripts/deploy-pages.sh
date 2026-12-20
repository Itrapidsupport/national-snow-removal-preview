#!/usr/bin/env bash
# Deploy the preview: https://itrapidsupport.github.io/national-snow-removal-preview/ (Pages = main:/, noindex).
# Repo layout: main root = built dist/, _source/ = this app (no node_modules/dist), README.md. Normal commits, no force push.
# Usage: scripts/deploy-pages.sh "commit message"   (clone: ~/.hermes/cache/scratch/nsr-preview-deploy, remote already set)
set -euo pipefail
APP="$(cd "$(dirname "$0")/.." && pwd)"
CLONE=${DEPLOY_DIR:-$HOME/.hermes/cache/scratch/nsr-preview-deploy}
MSG=${1:?commit message}
cd "$APP"
[ "${SKIP_BUILD:-}" = 1 ] || npm run build
grep -q 'noindex' dist/index.html || { echo "noindex missing"; exit 1; }
[ ! -e dist/CNAME ] || { echo "CNAME in a preview build"; exit 1; }
BIG=$(find dist -type f -size +10M); [ -z "$BIG" ] || { echo "files >10MB: $BIG"; exit 1; }
cd "$CLONE"
[ -z "$(git status --porcelain)" ] || { echo "deploy clone is dirty"; exit 1; }
git pull -q --ff-only origin main
rsync -a --delete --exclude .git --exclude README.md --exclude _source "$APP/dist/" "$CLONE/"
rsync -a --delete --exclude node_modules --exclude dist --exclude dist-ssr --exclude .git "$APP/" "$CLONE/_source/"
git add -A
git diff --stat --cached | tail -3
git -c user.name="IT Rapid Support" -c user.email="itrapidsupport-previews@users.noreply.github.com" commit -qm "$MSG"
git push -q origin main 2>&1 | grep -v 25308 || true
echo "pushed $(git rev-parse --short HEAD); remote $(git ls-remote origin main | cut -c1-7)"

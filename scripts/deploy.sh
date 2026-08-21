#!/usr/bin/env bash
# One-shot: create public GitHub repo, push, deploy full app on Render.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT"

GH_USER="${GH_USER:-jaydeep44}"
GH_TOKEN="${GH_TOKEN:?Set GH_TOKEN}"
REPO_NAME="${REPO_NAME:-Order-Management}"
RENDER_API_KEY="${RENDER_API_KEY:?Set RENDER_API_KEY}"
SERVICE_NAME="${SERVICE_NAME:-savor-order-management}"

echo "==> Checking GitHub auth..."
GH_LOGIN=$(curl -fsS -H "Authorization: Bearer $GH_TOKEN" -H "Accept: application/vnd.github+json" \
  https://api.github.com/user | sed -n 's/.*"login":[[:space:]]*"\([^"]*\)".*/\1/p' | head -1)
echo "    GitHub user: $GH_LOGIN"

echo "==> Ensuring public repo $GH_USER/$REPO_NAME exists..."
HTTP=$(curl -sS -o /tmp/gh-repo.json -w "%{http_code}" \
  -H "Authorization: Bearer $GH_TOKEN" -H "Accept: application/vnd.github+json" \
  "https://api.github.com/repos/$GH_USER/$REPO_NAME")
if [[ "$HTTP" == "404" ]]; then
  curl -fsS -X POST -H "Authorization: Bearer $GH_TOKEN" -H "Accept: application/vnd.github+json" \
    https://api.github.com/user/repos \
    -d "{\"name\":\"$REPO_NAME\",\"private\":false,\"description\":\"Order management (food delivery) — full stack\"}" \
    >/tmp/gh-create.json
  echo "    Created public repo."
elif [[ "$HTTP" == "200" ]]; then
  echo "    Repo already exists."
else
  echo "    Unexpected GitHub status $HTTP:"; cat /tmp/gh-repo.json; exit 1
fi

CLONE_URL="https://github.com/$GH_USER/$REPO_NAME.git"
PUSH_URL="https://$GH_USER:${GH_TOKEN}@github.com/$GH_USER/$REPO_NAME.git"

echo "==> Pushing main to GitHub..."
if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "$PUSH_URL"
else
  git remote add origin "$PUSH_URL"
fi
git push -u origin main
# Scrub token from remote URL after push
git remote set-url origin "$CLONE_URL"
echo "    Repo: $CLONE_URL"

echo "==> Looking up Render owner..."
OWNER_ID=$(curl -fsS -H "Authorization: Bearer $RENDER_API_KEY" -H "Accept: application/json" \
  https://api.render.com/v1/owners | sed -n 's/.*"id":[[:space:]]*"\([^"]*\)".*/\1/p' | head -1)
if [[ -z "$OWNER_ID" ]]; then
  echo "Could not resolve Render owner id"; exit 1
fi
echo "    Owner: $OWNER_ID"

echo "==> Checking for existing Render service..."
EXISTING=$(curl -fsS -H "Authorization: Bearer $RENDER_API_KEY" \
  "https://api.render.com/v1/services?name=$SERVICE_NAME&limit=20" || true)
SERVICE_ID=$(echo "$EXISTING" | sed -n 's/.*"id":[[:space:]]*"\(srv-[^"]*\)".*/\1/p' | head -1)

if [[ -z "$SERVICE_ID" ]]; then
  echo "==> Creating Render web service (frontend+backend)..."
  # Single Node service: build both workspaces, start Express (serves SPA + API + SSE)
  curl -fsS -X POST "https://api.render.com/v1/services" \
    -H "Authorization: Bearer $RENDER_API_KEY" \
    -H "Accept: application/json" \
    -H "Content-Type: application/json" \
    -d "{
      \"type\": \"web_service\",
      \"name\": \"$SERVICE_NAME\",
      \"ownerId\": \"$OWNER_ID\",
      \"repo\": \"$CLONE_URL\",
      \"branch\": \"main\",
      \"autoDeploy\": \"yes\",
      \"serviceDetails\": {
        \"runtime\": \"node\",
        \"plan\": \"free\",
        \"region\": \"oregon\",
        \"buildCommand\": \"npm install && npm run build --workspace frontend && npm run build --workspace backend\",
        \"startCommand\": \"npm run start --workspace backend\",
        \"healthCheckPath\": \"/health\",
        \"envSpecificDetails\": {
          \"buildCommand\": \"npm install && npm run build --workspace frontend && npm run build --workspace backend\",
          \"startCommand\": \"npm run start --workspace backend\"
        }
      },
      \"envVars\": [
        { \"key\": \"NODE_ENV\", \"value\": \"production\" }
      ]
    }" >/tmp/render-create.json

  SERVICE_ID=$(sed -n 's/.*"id":[[:space:]]*"\(srv-[^"]*\)".*/\1/p' /tmp/render-create.json | head -1)
  SERVICE_URL=$(sed -n 's/.*"url":[[:space:]]*"\([^"]*\)".*/\1/p' /tmp/render-create.json | head -1)
  echo "    Created service: $SERVICE_ID"
else
  echo "    Service exists: $SERVICE_ID — triggering deploy..."
  curl -fsS -X POST "https://api.render.com/v1/services/$SERVICE_ID/deploys" \
    -H "Authorization: Bearer $RENDER_API_KEY" \
    -H "Content-Type: application/json" \
    -d '{"clearCache":"do_not_clear"}' >/tmp/render-deploy.json || true
  SERVICE_URL=$(curl -fsS -H "Authorization: Bearer $RENDER_API_KEY" \
    "https://api.render.com/v1/services/$SERVICE_ID" | sed -n 's/.*"url":[[:space:]]*"\([^"]*\)".*/\1/p' | head -1)
fi

if [[ -z "${SERVICE_URL:-}" ]]; then
  SERVICE_URL="https://${SERVICE_NAME}.onrender.com"
fi

echo
echo "============================================"
echo "GitHub:  $CLONE_URL"
echo "Render:  $SERVICE_URL"
echo "============================================"
echo "First Render free-tier deploy can take 3–8 minutes."
echo "Poll: curl -s $SERVICE_URL/health"

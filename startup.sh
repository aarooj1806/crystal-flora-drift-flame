#!/bin/sh
# Restart contract for the Campus Connect preview.
# Frontend is the workspace app on port 8080. The Express API listens on 3001.
set -eu
cd /workspace

if ! curl -sf -o /dev/null --max-time 1 http://127.0.0.1:3001/api/health; then
  if [ ! -d /workspace/campus-connect/backend/node_modules ]; then
    npm install --prefix /workspace/campus-connect/backend
  fi
  npm run dev --prefix /workspace/campus-connect/backend > /tmp/campus-connect-api.log 2>&1 &
fi

if curl -sf -o /dev/null --max-time 1 http://127.0.0.1:8080/; then
  exit 0
fi

npm run dev > /tmp/campus-connect-web.log 2>&1 &

i=0
while [ "$i" -lt 40 ]; do
  if curl -sf -o /dev/null --max-time 1 http://127.0.0.1:8080/; then
    exit 0
  fi
  i=$((i + 1))
  sleep 0.5
done

echo "Campus Connect preview did not become ready on port 8080" >&2
exit 1

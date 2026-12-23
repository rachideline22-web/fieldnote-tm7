#!/bin/zsh
set -e
cd "$(dirname "$0")"
PORT=8765
for TRY_PORT in 8765 8766 8767; do
  if ! /usr/sbin/lsof -nP -iTCP:"$TRY_PORT" -sTCP:LISTEN >/dev/null 2>&1; then
    PORT="$TRY_PORT"
    break
  fi
done
URL="http://localhost:${PORT}/"
echo "Fieldnote is running at ${URL}"
echo "Leave this Terminal window open while you use the local server. Press Control-C to stop it."
python3 -m http.server "$PORT" --bind 127.0.0.1 &
SERVER_PID=$!
cleanup() { kill "$SERVER_PID" >/dev/null 2>&1 || true; }
trap cleanup EXIT INT TERM
sleep 1
open "$URL" >/dev/null 2>&1 || true
wait "$SERVER_PID"

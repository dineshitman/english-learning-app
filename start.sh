#!/bin/bash
# One-click start for English Learning App
# Opens http://localhost:8080 in your browser

DIR="$(cd "$(dirname "$0")" && pwd)"
PORT=8080

echo ""
echo "  📚 English Step by Step – Starting..."
echo "  Open in browser: http://localhost:$PORT"
echo ""

cd "$DIR"

if lsof -i :$PORT >/dev/null 2>&1; then
  echo "  Server is already running in background on port $PORT."
else
  if command -v python3 &>/dev/null; then
    nohup python3 -m http.server "$PORT" >/dev/null 2>&1 &
  elif command -v python &>/dev/null; then
    nohup python -m SimpleHTTPServer "$PORT" >/dev/null 2>&1 &
  else
    echo "Python not found. Opening index.html directly in browser..."
    open "$DIR/index.html"
    exit 0
  fi
  echo "  Server started successfully in background!"
fi

(sleep 1 && open "http://localhost:$PORT" 2>/dev/null) &


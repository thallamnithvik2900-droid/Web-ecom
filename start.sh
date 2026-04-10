#!/bin/bash
echo "⚡ Starting VOLT Store..."
echo ""
echo "Starting backend on :5000..."
cd backend && npm install -s && node server.js &
BACK_PID=$!

sleep 2

echo "Starting frontend on :5173..."
cd ../frontend && npm install -s && npm run dev &
FRONT_PID=$!

echo ""
echo "✅ Running! Open http://localhost:5173"
echo "Press Ctrl+C to stop both servers."
wait

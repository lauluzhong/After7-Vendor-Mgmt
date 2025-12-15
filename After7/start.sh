#!/bin/bash
echo "🚀 Starting After7 Vendor Portal Setup..."

# Check if npm exists
if ! command -v npm &> /dev/null; then
    echo "❌ Error: npm/node not found."
    echo "Please ensure Node.js is installed on your Mac."
    echo "You can download it from: https://nodejs.org/"
    echo ""
    echo "If you have it installed, try restarting your terminal."
    exit 1
fi

echo "📦 Installing dependencies (this might take a minute)..."
npm install

echo "✅ Setup complete!"
echo "🌐 Starting server at http://localhost:5173"
echo "Press Ctrl+C to stop."
echo ""
npm run dev

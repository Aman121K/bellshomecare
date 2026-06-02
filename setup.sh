#!/bin/bash

# Bell's Home Care Mobile - Quick Start Script

echo "🔔 Bell's Home Care Mobile - Setup"
echo "=================================="
echo ""

# Check if node is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install it from https://nodejs.org"
    exit 1
fi

echo "✅ Node.js found: $(node -v)"
echo ""

# Navigate to project
cd "$(dirname "$0")" || exit

echo "📦 Installing dependencies..."
npm install

echo ""
echo "✅ Setup complete!"
echo ""
echo "🚀 Quick commands:"
echo "   iOS:     npm run ios"
echo "   Android: npm run android"
echo "   Start:   npm start"
echo ""
echo "📱 To run on a device:"
echo "   iOS Device:     react-native run-ios --device 'Device Name'"
echo "   Android Device: react-native run-android (with USB debugging enabled)"
echo ""
echo "📖 For more information, see SETUP_GUIDE.md"
echo ""

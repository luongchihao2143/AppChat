#!/bin/bash

# AppChat Automation Testing Setup Script
# This script sets up n8n for automated testing

echo "🚀 Setting up AppChat Automation Testing with n8n"
echo "=================================================="

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Navigate to automation directory
cd "$(dirname "$0")"

echo "📦 Installing test dependencies..."
cd ..
yarn install

echo "🐳 Starting n8n with Docker Compose..."
cd automation
docker-compose up -d

echo "⏳ Waiting for n8n to start..."
sleep 10

# Check if n8n is running
if curl -f http://localhost:5679 &> /dev/null; then
    echo "✅ n8n is running at http://localhost:5679"
    echo "📋 Default credentials:"
    echo "   Username: admin"
    echo "   Password: your_secure_password"
    echo ""
    echo "🔧 Next steps:"
    echo "1. Open http://localhost:5679 in your browser"
    echo "2. Login with the credentials above"
    echo "3. Import the workflow from: automation/n8n/appchat-testing-workflow.json"
    echo "4. Configure Slack notifications (optional)"
    echo "5. Activate the workflow"
else
    echo "❌ Failed to start n8n. Please check Docker logs:"
    echo "   docker-compose logs n8n"
fi

echo ""
echo "🧪 Available test commands:"
echo "   yarn test          # Run unit tests"
echo "   yarn test:api      # Run API tests"
echo "   yarn test:coverage # Run tests with coverage"
echo ""
echo "📚 Check the automation documentation in automation/README.md"
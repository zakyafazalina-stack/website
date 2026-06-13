#!/bin/bash

# SIMS Project Setup Script
# This script sets up the entire SIMS project for development

echo "🚀 Starting SIMS Project Setup..."

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print status
status() {
    echo -e "${GREEN}✓${NC} $1"
}

error() {
    echo -e "${RED}✗${NC} $1"
    exit 1
}

warning() {
    echo -e "${YELLOW}!${NC} $1"
}

# Check Node.js
echo -e "\n${YELLOW}Checking prerequisites...${NC}"
if ! command -v node &> /dev/null; then
    error "Node.js is not installed"
fi
status "Node.js $(node --version) found"

# Check npm
if ! command -v npm &> /dev/null; then
    error "npm is not installed"
fi
status "npm $(npm --version) found"

# Setup Backend
echo -e "\n${YELLOW}Setting up Backend...${NC}"
cd backend

if [ ! -f .env ]; then
    if [ -f .env.example ]; then
        cp .env.example .env
        warning "Created .env from .env.example - Please update with your credentials"
    else
        error ".env.example not found"
    fi
fi

status ".env file exists"

echo "Installing backend dependencies..."
npm install || error "Backend npm install failed"
status "Backend dependencies installed"

cd ..

# Setup Frontend
echo -e "\n${YELLOW}Setting up Frontend...${NC}"
cd frontend

if [ ! -f .env ]; then
    if [ -f .env.example ]; then
        cp .env.example .env
        warning "Created .env from .env.example"
    else
        error ".env.example not found"
    fi
fi

status ".env file exists"

echo "Installing frontend dependencies..."
npm install || error "Frontend npm install failed"
status "Frontend dependencies installed"

cd ..

# Summary
echo -e "\n${GREEN}✅ Setup completed successfully!${NC}\n"

echo "Next steps:"
echo ""
echo "1. Update environment variables:"
echo "   - Backend: edit backend/.env"
echo "   - Frontend: edit frontend/.env"
echo ""
echo "2. Start MongoDB:"
echo "   - Make sure MongoDB is running on localhost:27017"
echo ""
echo "3. Start development servers:"
echo "   - Terminal 1: cd backend && npm run dev"
echo "   - Terminal 2: cd frontend && npm run dev"
echo ""
echo "4. Open browser:"
echo "   - Frontend: http://localhost:5173"
echo "   - Backend API: http://localhost:5000"
echo ""
echo "📚 Documentation:"
echo "   - README.md - Project overview"
echo "   - DEPLOYMENT.md - Deployment guide"
echo "   - ENV_SETUP.md - Environment configuration"
echo ""

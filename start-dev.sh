#!/bin/bash

# SIMS Development Start Script
# This script starts all development servers

echo "🚀 Starting SIMS Development Environment..."

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Check if MongoDB is running
echo "Checking MongoDB..."
if ! pgrep -x "mongod" > /dev/null; then
    echo -e "${YELLOW}⚠ MongoDB is not running${NC}"
    echo "Please start MongoDB before running this script"
    echo "Linux/Mac: mongod"
    echo "Or use: docker-compose up -d mongodb"
    exit 1
fi

echo -e "${GREEN}✓${NC} MongoDB is running"

# Start Backend
echo ""
echo -e "${YELLOW}Starting Backend...${NC}"
cd backend
npm run dev &
BACKEND_PID=$!
echo -e "${GREEN}✓${NC} Backend started (PID: $BACKEND_PID)"

# Start Frontend
echo ""
echo -e "${YELLOW}Starting Frontend...${NC}"
cd ../frontend
npm run dev &
FRONTEND_PID=$!
echo -e "${GREEN}✓${NC} Frontend started (PID: $FRONTEND_PID)"

# Print URLs
echo ""
echo -e "${GREEN}✅ All services started!${NC}"
echo ""
echo "URLs:"
echo "  Frontend:  http://localhost:5173"
echo "  Backend:   http://localhost:5000"
echo "  API:       http://localhost:5000/api"
echo ""
echo "Processes:"
echo "  Backend PID:  $BACKEND_PID"
echo "  Frontend PID: $FRONTEND_PID"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

# Wait for all processes
wait

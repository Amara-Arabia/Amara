#!/bin/bash

# Build Verification Script
# 
# Runs Next.js build and verifies the output for deployment readiness

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo ""
echo "🔨 Verifying Next.js Build..."
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo -e "${RED}❌ node_modules directory not found${NC}"
    echo "   Run 'pnpm install' or 'npm install' first"
    exit 1
fi

# Determine package manager
if [ -f "pnpm-lock.yaml" ]; then
    PM="pnpm"
    BUILD_CMD="pnpm build"
elif [ -f "package-lock.json" ]; then
    PM="npm"
    BUILD_CMD="npm run build"
else
    echo -e "${YELLOW}⚠️  No lock file found, defaulting to npm${NC}"
    PM="npm"
    BUILD_CMD="npm run build"
fi

echo "📦 Using package manager: $PM"
echo ""

# Clean previous build if it exists
if [ -d ".next" ]; then
    echo "🧹 Cleaning previous build..."
    rm -rf .next
fi

# Run build
echo "🏗️  Running build command: $BUILD_CMD"
echo ""

if $BUILD_CMD; then
    echo ""
    echo -e "${GREEN}✅ Build completed successfully!${NC}"
else
    echo ""
    echo -e "${RED}❌ Build failed!${NC}"
    echo "   Check the error messages above"
    exit 1
fi

# Verify .next directory structure
echo ""
echo "📁 Verifying build output structure..."

REQUIRED_DIRS=(".next/static" ".next/server")
MISSING_DIRS=()

for dir in "${REQUIRED_DIRS[@]}"; do
    if [ -d "$dir" ]; then
        echo -e "${GREEN}✅ Found: $dir${NC}"
    else
        echo -e "${RED}❌ Missing: $dir${NC}"
        MISSING_DIRS+=("$dir")
    fi
done

if [ ${#MISSING_DIRS[@]} -gt 0 ]; then
    echo ""
    echo -e "${RED}❌ Build output is incomplete!${NC}"
    exit 1
fi

# Check build size (warn if unusually large)
echo ""
echo "📊 Checking build size..."

BUILD_SIZE=$(du -sh .next 2>/dev/null | cut -f1)
echo "   Build size: $BUILD_SIZE"

# Check for common issues
echo ""
echo "🔍 Checking for common issues..."

# Check for TypeScript errors in build output
if [ -f ".next/type-check-error.txt" ]; then
    echo -e "${YELLOW}⚠️  TypeScript errors detected during build${NC}"
    echo "   Review .next/type-check-error.txt"
fi

# Check if static files are present
if [ ! -d "public" ]; then
    echo -e "${YELLOW}⚠️  No public directory found${NC}"
else
    echo -e "${GREEN}✅ Public directory found${NC}"
fi

echo ""
echo -e "${GREEN}✅ Build verification complete!${NC}"
echo ""


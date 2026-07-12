#!/bin/bash
# S3 Deployment Script for MyriadBridge Website
# Make this executable: chmod +x deploy-to-s3.sh

set -e

# Configuration
BUCKET_NAME="${BUCKET_NAME:-myriadbridge-website}"
REGION="${REGION:-us-east-1}"
PROFILE="${AWS_PROFILE:-default}"  # Use AWS_PROFILE env var or default

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}🚀 MyriadBridge S3 Deployment Script${NC}\n"

# Check AWS CLI is installed
if ! command -v aws &> /dev/null; then
    echo -e "${RED}❌ AWS CLI is not installed. Please install it first.${NC}"
    echo "Visit: https://aws.amazon.com/cli/"
    exit 1
fi

# Check if bucket exists
if ! aws s3 ls "s3://$BUCKET_NAME" --profile $PROFILE 2>/dev/null; then
    echo -e "${YELLOW}📦 Bucket doesn't exist. Creating...${NC}"
    aws s3 mb "s3://$BUCKET_NAME" --region $REGION --profile $PROFILE
    echo -e "${GREEN}✓ Bucket created${NC}\n"
fi

# Upload files to S3
echo -e "${YELLOW}📤 Uploading files to S3...${NC}"
aws s3 sync . "s3://$BUCKET_NAME" \
    --profile $PROFILE \
    --exclude ".git/*" \
    --exclude ".gitignore" \
    --exclude "*.sh" \
    --exclude "deploy-to-s3.sh" \
    --exclude "s3-bucket-policy.json" \
    --exclude "*.md" \
    --exclude "package.json" \
    --exclude "package-lock.json" \
    --exclude "CHANGELOG" \
    --cache-control "max-age=3600" \
    --delete

echo -e "${GREEN}✓ Files uploaded${NC}\n"

# HTML files: short cache so updates appear quickly
echo -e "${YELLOW}⚙️  Setting cache headers for HTML files...${NC}"
aws s3 cp "s3://$BUCKET_NAME" "s3://$BUCKET_NAME" \
    --profile $PROFILE \
    --recursive \
    --exclude "*" \
    --include "*.html" \
    --cache-control "max-age=300, must-revalidate" \
    --metadata-directive COPY

echo -e "${GREEN}✓ HTML cache headers set${NC}\n"

# JS/CSS files: medium cache; bump filenames to bust cache on changes
echo -e "${YELLOW}⚙️  Setting cache headers for JS/CSS files...${NC}"
aws s3 cp "s3://$BUCKET_NAME" "s3://$BUCKET_NAME" \
    --profile $PROFILE \
    --recursive \
    --exclude "*" \
    --include "*.js" \
    --include "*.css" \
    --cache-control "max-age=3600, must-revalidate" \
    --content-type "application/javascript" \
    --metadata-directive COPY 2>/dev/null || true

# Re-apply correct content-type for CSS separately
aws s3 cp "s3://$BUCKET_NAME" "s3://$BUCKET_NAME" \
    --profile $PROFILE \
    --recursive \
    --exclude "*" \
    --include "*.css" \
    --cache-control "max-age=3600, must-revalidate" \
    --content-type "text/css" \
    --metadata-directive COPY 2>/dev/null || true

echo -e "${GREEN}✓ JS/CSS cache headers set${NC}\n"

# Get bucket URL
BUCKET_URL=$(aws s3 website s3://$BUCKET_NAME --profile $PROFILE 2>/dev/null | grep -o 'http[^[:space:]]*' || echo "")

if [ -z "$BUCKET_URL" ]; then
    BUCKET_URL="http://$BUCKET_NAME.s3-website-$REGION.amazonaws.com"
fi

echo -e "${GREEN}✅ Deployment Complete!${NC}"
echo -e "${GREEN}Website URL: $BUCKET_URL${NC}\n"

# Optional: Setup CloudFront
echo -e "${YELLOW}📝 Next Steps:${NC}"
echo "1. Configure custom domain (if applicable)"
echo "2. Set up CloudFront CDN for better performance"
echo "3. Enable HTTPS with ACM certificate"
echo "4. Configure Route53 DNS (if using custom domain)"
echo "5. Enable CloudWatch monitoring"

echo -e "\n${YELLOW}📖 Useful Commands:${NC}"
echo "# View bucket contents"
echo "aws s3 ls s3://$BUCKET_NAME --recursive"
echo ""
echo "# Deploy again"
echo "./deploy-to-s3.sh"
echo ""
echo "# Delete all objects (CAUTION!)"
echo "aws s3 rm s3://$BUCKET_NAME --recursive"

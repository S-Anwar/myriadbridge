# AWS S3 Deployment for MyriadBridge Website

This guide explains how to host the MyriadBridge website on Amazon S3 with CloudFront.

> **Primary deployment method:** Push/merge to the `main` branch — GitHub Actions handles the rest automatically. See [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

## Why S3 for Static Websites?

✅ **Cost-effective** — see [COST-ANALYSIS.md](COST-ANALYSIS.md) for estimates  
✅ **Scalable** — automatic scaling for traffic spikes  
✅ **Reliable** — 99.99% uptime SLA  
✅ **Fast** — global CDN with CloudFront  
✅ **Secure** — HTTPS/SSL support with CloudFront  
✅ **Low maintenance** — no servers to manage  

## Prerequisites

1. **AWS Account** — [Create one here](https://aws.amazon.com)
2. **AWS CLI** — [Install AWS CLI v2](https://aws.amazon.com/cli/)
3. **AWS Credentials** — Configure with `aws configure`

---

## Automated Deployment (Recommended)

Deployment triggers automatically on every merge to `main` via GitHub Actions.

**Setup steps:**
1. Add the following secrets to your GitHub repo under **Settings → Secrets → Actions**:

   | Secret | Value |
   |---|---|
   | `AWS_ACCESS_KEY_ID` | IAM user access key |
   | `AWS_SECRET_ACCESS_KEY` | IAM user secret key |
   | `AWS_REGION` | e.g. `us-east-1` |
   | `S3_BUCKET_NAME` | Your S3 bucket name |

2. Merge a PR into `main` — the workflow runs automatically.

The workflow syncs all web assets, sets correct cache headers, and applies proper MIME types for JS and CSS.

---

## Manual Deployment

### Step 1: Create S3 Bucket

```bash
aws s3 mb s3://your-bucket-name --region us-east-1
```

### Step 2: Enable Static Website Hosting

**Via AWS CLI:**
```bash
aws s3 website s3://your-bucket-name \
  --index-document index.html \
  --error-document 404.html
```

**Via AWS Console:**
- S3 → Your Bucket → Properties → Static website hosting → Edit
- Enable static website hosting
- Index document: `index.html`
- Error document: `404.html`

### Step 3: Disable Block Public Access

- S3 → Your Bucket → Permissions → Block public access → Edit → uncheck all

### Step 4: Apply Bucket Policy (allow public read)

In the AWS Console, go to S3 → Your Bucket → Permissions → Bucket policy and paste:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::your-bucket-name/*"
    }
  ]
}
```

### Step 5: Upload Files

```bash
aws s3 sync . s3://your-bucket-name \
  --exclude ".git/*" \
  --exclude ".github/*" \
  --exclude ".gitignore" \
  --exclude "*.sh" \
  --exclude "*.md" \
  --exclude "*.xlsx" \
  --exclude "package.json" \
  --exclude "package-lock.json" \
  --exclude "CHANGELOG" \
  --exclude "s3-bucket-policy.json" \
  --cache-control "max-age=3600" \
  --delete
```

### Step 6: Set Cache Headers

```bash
# HTML — short cache so updates appear quickly
aws s3 cp s3://your-bucket-name s3://your-bucket-name \
  --recursive \
  --exclude "*" --include "*.html" \
  --cache-control "max-age=300, must-revalidate" \
  --metadata-directive COPY

# JS — correct MIME type
aws s3 cp s3://your-bucket-name s3://your-bucket-name \
  --recursive \
  --exclude "*" --include "*.js" \
  --cache-control "max-age=3600, must-revalidate" \
  --content-type "application/javascript" \
  --metadata-directive COPY

# CSS — correct MIME type
aws s3 cp s3://your-bucket-name s3://your-bucket-name \
  --recursive \
  --exclude "*" --include "*.css" \
  --cache-control "max-age=3600, must-revalidate" \
  --content-type "text/css" \
  --metadata-directive COPY
```

### Step 7: Access Your Website

```
http://your-bucket-name.s3-website-us-east-1.amazonaws.com
```

---

## CloudFront (HTTPS + CDN)

### Create Distribution

```bash
aws cloudfront create-distribution \
  --origin-domain-name your-bucket-name.s3.amazonaws.com \
  --default-root-object index.html
```

**Benefits:** HTTPS, global edge caching, custom domain support, CloudFront compression.

> **Tip:** Use **Origin Access Control (OAC)** to block direct S3 access so all traffic goes through CloudFront (better security + fewer S3 GET charges).

### Enable Compression

CloudFront Console → Distribution → Behaviors → Edit → Compress objects automatically → Yes

### Abuse / Rate Limiting

Add **AWS WAF** to the CloudFront distribution with a rate-based rule (e.g. 1000 req / 5 min per IP). See [COST-ANALYSIS.md](COST-ANALYSIS.md) for pricing.

---

## Custom Domain + HTTPS

```bash
# Request SSL certificate (must be in us-east-1 for CloudFront)
aws acm request-certificate \
  --domain-name yourdomain.com \
  --subject-alternative-names "*.yourdomain.com" \
  --region us-east-1
```

Then attach the certificate to your CloudFront distribution and update your DNS CNAME to point to the CloudFront domain.

---

## Cost

See [COST-ANALYSIS.md](COST-ANALYSIS.md) for a detailed breakdown. Summary: **~$0.10–$0.50/month** for S3 + CloudFront at typical traffic.

---

## Troubleshooting

| Symptom | Fix |
|---|---|
| 403 Access Denied | Check bucket policy and Block Public Access settings |
| Files not updating | Invalidate CloudFront cache; hard-refresh browser |
| 404 on pages | Confirm all HTML files uploaded; check CloudFront error page config points to `404.html` |
| JS/CSS MIME type errors | Re-run the cache header steps above to set correct content-type |
| Slow first load | Enable CloudFront compression |

---

## Security Best Practices

1. Use **OAC** on CloudFront — block direct S3 access
2. Use **IAM roles** (not root credentials) for deployment
3. Enable **S3 bucket versioning** for rollback capability
4. Enable **S3 server access logging**
5. Use **CloudFront + ACM** for HTTPS — never serve over plain HTTP
6. Set a **CloudWatch billing alert** to catch unexpected cost spikes early

---

## Resources

- [S3 Static Website Hosting](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html)
- [CloudFront Documentation](https://docs.aws.amazon.com/cloudfront/)
- [AWS WAF](https://docs.aws.amazon.com/waf/)
- [AWS Pricing Calculator](https://calculator.aws/)


This guide explains how to host the MyriadBridge website on Amazon S3.

## Why S3 for Static Websites?

✅ **Cost-effective** - Pay only for what you use  
✅ **Scalable** - Automatic scaling for traffic spikes  
✅ **Reliable** - 99.99% uptime SLA  
✅ **Fast** - Global CDN with CloudFront  
✅ **Secure** - HTTPS/SSL support with CloudFront  
✅ **Low maintenance** - No servers to manage  

## Prerequisites

1. **AWS Account** - [Create one here](https://aws.amazon.com)
2. **AWS CLI** - [Install AWS CLI v2](https://aws.amazon.com/cli/)
3. **AWS Credentials** - Configure with `aws configure`

## Quick Start (5 minutes)

### Option 1: Using the Deployment Script

```bash
# Make script executable
chmod +x deploy-to-s3.sh

# Run deployment
./deploy-to-s3.sh
```

### Option 2: Manual Deployment

1. **Create S3 Bucket**
   ```bash
   aws s3 mb s3://myriadbridge-website --region us-east-1
   ```

2. **Upload Files**
   ```bash
   aws s3 sync . s3://myriadbridge-website \
     --exclude ".git/*" \
     --exclude "*.md"
   ```

3. **Enable Static Website Hosting**
   ```bash
   aws s3 website s3://myriadbridge-website \
     --index-document index.html \
     --error-document index.html
   ```

4. **Apply Bucket Policy** (make files public)
   ```bash
   aws s3api put-bucket-policy \
     --bucket myriadbridge-website \
     --policy file://s3-bucket-policy.json
   ```

5. **Get Your Website URL**
   ```bash
   aws s3api get-bucket-website \
     --bucket myriadbridge-website \
     --query 'WebsiteConfiguration.IndexDocument' \
     --output text
   ```

## Step-by-Step Configuration

### Step 1: Create S3 Bucket

```bash
# Create bucket (bucket name must be globally unique)
aws s3 mb s3://your-bucket-name

# Verify it was created
aws s3 ls s3://your-bucket-name
```

### Step 2: Enable Static Website Hosting

**Via AWS CLI:**
```bash
aws s3 website s3://your-bucket-name \
  --index-document index.html \
  --error-document index.html
```

**Via AWS Console:**
- Go to S3 > Your Bucket > Properties
- Scroll to "Static website hosting"
- Click "Edit"
- Enable static website hosting
- Set Index document: `index.html`
- Set Error document: `index.html`

### Step 3: Upload Website Files

```bash
# Upload all files
aws s3 sync . s3://your-bucket-name \
  --exclude ".git/*" \
  --exclude ".gitignore" \
  --exclude "*.sh" \
  --exclude "*.md"

# Or upload specific file
aws s3 cp index.html s3://your-bucket-name/
```

### Step 4: Configure Bucket Policy

Apply the `s3-bucket-policy.json` via CLI:

```bash
aws s3api put-bucket-policy \
  --bucket your-bucket-name \
  --policy file://s3-bucket-policy.json
```

### Step 5: Access Your Website

Your website will be available at:
```
http://your-bucket-name.s3-website-us-east-1.amazonaws.com
```

## Advanced: Use CloudFront for HTTPS & Better Performance

### Create CloudFront Distribution

```bash
aws cloudfront create-distribution \
  --origin-domain-name your-bucket-name.s3.amazonaws.com \
  --default-root-object index.html
```

**Benefits:**
- HTTPS/SSL encryption
- Global CDN (faster delivery worldwide)
- Better caching
- Custom domain support

## Connect Custom Domain

### With Route 53 (AWS DNS)

```bash
# Create hosted zone for your domain
aws route53 create-hosted-zone \
  --name yourdomain.com \
  --caller-reference $(date +%s)

# Create alias record pointing to S3
# (Use AWS Console for this - easier to configure)
```

### With External DNS Provider

1. Create CNAME record:
   ```
   myriadbridge.yourdomain.com CNAME your-bucket-name.s3-website-region.amazonaws.com
   ```

2. For root domain, use ALIAS record (if supported):
   ```
   @ ALIAS your-bucket-name.s3-website-region.amazonaws.com
   ```

## Enable HTTPS (Recommended)

### Using CloudFront with AWS Certificate Manager

```bash
# Request SSL certificate
aws acm request-certificate \
  --domain-name yourdomain.com \
  --subject-alternative-names "*.yourdomain.com" \
  --region us-east-1
```

Then:
1. Create CloudFront distribution
2. Attach SSL certificate
3. Update DNS to point to CloudFront

## Optimize Performance

### Cache Headers (via AWS CLI)

```bash
# Set HTML cache to 5 minutes (must revalidate)
aws s3 cp s3://your-bucket-name \
  s3://your-bucket-name \
  --recursive \
  --include "*.html" \
  --cache-control "max-age=300, must-revalidate" \
  --metadata-directive COPY

# Set static assets cache to 1 year
aws s3 cp s3://your-bucket-name \
  s3://your-bucket-name \
  --recursive \
  --include "*.css" --include "*.js" --include "*.jpg" \
  --cache-control "max-age=31536000, public" \
  --metadata-directive COPY
```

### Enable CloudFront Compression

1. Go to CloudFront distribution settings
2. Behavior Settings
3. Enable "Compress Objects Automatically"

## Monitoring & Analytics

### CloudWatch Metrics

```bash
# View CloudFront requests
aws cloudwatch get-metric-statistics \
  --namespace AWS/CloudFront \
  --metric-name Requests \
  --statistics Sum \
  --start-time 2026-05-01T00:00:00Z \
  --end-time 2026-05-02T00:00:00Z \
  --period 86400
```

### S3 Access Logs

Enable logging to track all requests to your bucket.

## Cost Estimation

For a typical website:

| Component | Cost |
|-----------|------|
| S3 Storage (10 GB) | ~$0.23/month |
| S3 Requests (1M/month) | ~$0.40/month |
| CloudFront (10GB outbound) | ~$0.85/month |
| **Total** | **~$1.50/month** |

*Prices vary by region. See [AWS Pricing](https://aws.amazon.com/s3/pricing/)*

## Troubleshooting

### 403 Access Denied

- Check bucket policy in `s3-bucket-policy.json`
- Ensure public read permissions are set

### Files not updating

- Clear CloudFront cache
- Clear browser cache (Ctrl+F5)
- Check file upload was successful

### 404 errors on subpages

- Ensure all HTML files uploaded
- Check S3 bucket structure matches local

### Slow loading

- Enable CloudFront
- Check CloudFront caching settings
- Optimize image files

## S3 Compatibility Check ✅

Your MyriadBridge website is fully S3-compatible:

✅ All relative file paths  
✅ No server-side code  
✅ Formspree contact form works in S3  
✅ No CORS issues  
✅ Modern browser APIs  
✅ SEO-friendly (static HTML)  

## Update & Maintenance

### Update Website

```bash
# Edit local files, then sync to S3
aws s3 sync . s3://your-bucket-name \
  --exclude ".git/*" \
  --delete
```

### Create Automatic Backups

```bash
# Sync to backup bucket
aws s3 sync s3://your-bucket-name s3://your-bucket-name-backup
```

### Deployment Pipeline

For automated deployments with GitHub/GitLab:
1. Push code to repository
2. CI/CD pipeline triggers
3. Runs tests
4. Deploys to S3
5. Invalidates CloudFront cache

## Security Best Practices

1. ✅ Enable versioning on S3 bucket
2. ✅ Enable MFA Delete protection
3. ✅ Use CloudFront with SSL/TLS
4. ✅ Enable S3 bucket logging
5. ✅ Use IAM roles for deployments
6. ✅ Block public access by default
7. ✅ Enable encryption at rest

## Resources

- [AWS S3 Documentation](https://docs.aws.amazon.com/s3/)
- [Static Website Hosting on S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html)
- [CloudFront Documentation](https://docs.aws.amazon.com/cloudfront/)
- [AWS Pricing Calculator](https://calculator.aws/)

---

**Questions?** Check AWS documentation or contact AWS support.

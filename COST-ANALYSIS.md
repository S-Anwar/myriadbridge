# AWS Hosting Cost Analysis — MyriadBridge Website

Estimates based on AWS pricing (2026) for a small IAM consulting static website.

---

## Free Tier (First 12 Months)

| Service | Free allowance |
|---|---|
| CloudFront data transfer out | 1 TB / month |
| CloudFront HTTP requests | 10 million / month |
| S3 storage | 5 GB |
| S3 GET requests | 20,000 / month |

All within free tier for a site of this size during the first year.

---

## Ongoing Monthly Cost (After Free Tier)

### S3 (Origin Storage)

| Item | Estimate | Cost |
|---|---|---|
| Storage (~20 HTML/CSS/JS files + logo) | < 5 MB | ~$0.00 |
| PUT requests (per GitHub Actions deploy) | ~50 / deploy | ~$0.00 |
| GET requests (served via CloudFront cache) | Minimal — CloudFront caches assets | ~$0.00 |

**S3 subtotal: ~$0.00 – $0.01 / month**

---

### CloudFront (CDN + HTTPS)

| Item | Usage estimate | Cost |
|---|---|---|
| Data transfer out to internet | 1–5 GB / month | ~$0.09 – $0.43 |
| HTTPS requests | 100K – 500K / month | ~$0.01 – $0.04 |

**CloudFront subtotal: ~$0.10 – $0.50 / month**

---

### Optional Add-ons

| Service | Purpose | Monthly cost |
|---|---|---|
| AWS WAF | Rate limiting / abuse protection | ~$6 – $10 |
| ACM SSL Certificate | HTTPS on custom domain | Free |
| Route 53 hosted zone | DNS for custom domain | ~$0.50 |
| Custom domain (e.g. myriadbridge.com) | Domain registration | ~$1.00 (amortised) |

---

## Total Cost Summary

| Scenario | Monthly estimate |
|---|---|
| S3 + CloudFront only | **~$0.10 – $0.50** |
| + Custom domain + Route 53 | **~$1.60 – $2.00** |
| + WAF rate limiting | **~$7.60 – $12.00** |

---

## Recommendations

- **Start with S3 + CloudFront only.** Cost is negligible.
- Add **Route 53 + custom domain** when going live publicly (~$1.50/month).
- Add **WAF** only if you observe traffic abuse or need compliance requirements (~$6/month extra).
- Use **AWS Budgets** (free) to set a monthly alert (e.g. $5 threshold) so unexpected costs are caught early.
- Use **Origin Access Control (OAC)** on CloudFront to block direct S3 access — reduces GET charges and prevents hotlinking.

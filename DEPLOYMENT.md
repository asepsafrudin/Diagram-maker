# Deployment Guide

## Overview

GUI Diagram Struktur & SOP dapat di-deploy ke berbagai platform dengan mudah. Panduan ini menjelaskan cara deploy ke platform populer.

## Prerequisites

- Node.js 18+ dan pnpm 10+
- Git untuk version control
- Account di platform deployment (Vercel, Netlify, Railway, dll)

## Build Process

### Local Build

```bash
# Install dependencies
pnpm install

# Type checking
pnpm check

# Build for production
pnpm build

# Output akan di-generate di dist/ folder
```

### Build Output

```
dist/
├── index.html          # Main HTML file
├── assets/             # Compiled JS, CSS, images
└── public/             # Static assets
```

## Platform-Specific Deployment

### 1. Vercel (Recommended)

Vercel adalah platform terbaik untuk deploy aplikasi React dengan zero-config setup.

#### Setup

```bash
# Install Vercel CLI
npm i -g vercel

# Login ke Vercel
vercel login

# Deploy
vercel --prod
```

#### Configuration (vercel.json)

```json
{
  "buildCommand": "pnpm build",
  "devCommand": "pnpm dev",
  "installCommand": "pnpm install",
  "framework": "vite",
  "outputDirectory": "dist"
}
```

#### Environment Variables

Set di Vercel Dashboard:
```
VITE_APP_TITLE=GUI Diagram Struktur & SOP
VITE_APP_LOGO=/logo.svg
```

### 2. Netlify

#### Setup

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

#### Configuration (netlify.toml)

```toml
[build]
  command = "pnpm build"
  publish = "dist"

[dev]
  command = "pnpm dev"
  port = 3000

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 3. Railway

#### Setup

```bash
# Login ke Railway
railway login

# Link project
railway link

# Deploy
railway up
```

#### Configuration (railway.json)

```json
{
  "buildCommand": "pnpm build",
  "startCommand": "pnpm start",
  "rootDirectory": "."
}
```

### 4. Docker Deployment

#### Dockerfile

```dockerfile
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy files
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

# Build
RUN pnpm build

# Production stage
FROM node:18-alpine

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy package files
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile --prod

# Copy built app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server ./server

# Expose port
EXPOSE 3000

# Start server
CMD ["pnpm", "start"]
```

#### Build & Run

```bash
# Build image
docker build -t diagram-maker .

# Run container
docker run -p 3000:3000 diagram-maker

# Push to Docker Hub
docker tag diagram-maker asepsafrudin/diagram-maker:latest
docker push asepsafrudin/diagram-maker:latest
```

### 5. AWS Deployment

#### S3 + CloudFront

```bash
# Build
pnpm build

# Upload to S3
aws s3 sync dist/ s3://my-bucket-name/ --delete

# Invalidate CloudFront
aws cloudfront create-invalidation \
  --distribution-id E1234567890ABC \
  --paths "/*"
```

#### Configuration

```bash
# Set environment variables
export AWS_REGION=ap-southeast-1
export AWS_BUCKET=my-bucket-name
export AWS_DISTRIBUTION_ID=E1234567890ABC
```

### 6. GitHub Pages

#### Setup

```bash
# Install gh-pages
pnpm add -D gh-pages

# Update package.json scripts
# "deploy": "pnpm build && gh-pages -d dist"

# Deploy
pnpm deploy
```

#### Configuration (.github/workflows/deploy.yml)

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - uses: pnpm/action-setup@v2
        with:
          version: 10
      
      - uses: actions/setup-node@v3
        with:
          node-version: 18
          cache: 'pnpm'
      
      - run: pnpm install
      - run: pnpm build
      
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## Environment Configuration

### Development

```bash
VITE_APP_TITLE=GUI Diagram Struktur & SOP (Dev)
VITE_APP_LOGO=/logo.svg
NODE_ENV=development
```

### Production

```bash
VITE_APP_TITLE=GUI Diagram Struktur & SOP
VITE_APP_LOGO=/logo.svg
NODE_ENV=production
VITE_ANALYTICS_ENDPOINT=https://analytics.example.com
VITE_ANALYTICS_WEBSITE_ID=xxx
```

## Performance Optimization

### Before Deployment

1. **Code Splitting**
   ```typescript
   const Component = lazy(() => import('./Component'));
   ```

2. **Image Optimization**
   - Use CDN URLs for images
   - Compress images
   - Use modern formats (WebP)

3. **Bundle Analysis**
   ```bash
   pnpm build --analyze
   ```

4. **Lighthouse Audit**
   - Run Lighthouse in Chrome DevTools
   - Target: 90+ score

### Deployment Checklist

- [ ] All tests passing
- [ ] TypeScript type checking passed
- [ ] No console errors/warnings
- [ ] Lighthouse score 90+
- [ ] Environment variables configured
- [ ] Build output optimized
- [ ] Security headers configured
- [ ] CORS properly configured
- [ ] SSL certificate valid
- [ ] Monitoring/logging setup

## Monitoring & Logging

### Application Monitoring

```bash
# Setup Sentry for error tracking
npm install @sentry/react

# Initialize in main.tsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: process.env.NODE_ENV,
});
```

### Analytics

```bash
# Setup Umami or similar
# Already configured in index.html
```

### Logs

```bash
# View logs (Vercel)
vercel logs

# View logs (Netlify)
netlify logs:functions

# View logs (Railway)
railway logs
```

## Database & Storage (Future)

### PostgreSQL Setup

```sql
-- Create database
CREATE DATABASE diagram_maker;

-- Create tables
CREATE TABLE diagrams (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL,
  name VARCHAR(255),
  type VARCHAR(50),
  data JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### S3 Storage

```javascript
// Configure AWS SDK
import AWS from 'aws-sdk';

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
});
```

## CI/CD Pipeline

### GitHub Actions

```yaml
name: CI/CD

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
        with:
          node-version: 18
          cache: 'pnpm'
      
      - run: pnpm install
      - run: pnpm check
      - run: pnpm build
      - run: pnpm test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v3
      - run: |
          curl -X POST ${{ secrets.DEPLOY_WEBHOOK }} \
            -H "Authorization: Bearer ${{ secrets.DEPLOY_TOKEN }}"
```

## Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild
rm -rf node_modules dist
pnpm install
pnpm build
```

### Deployment Fails

- Check environment variables
- Verify Node version compatibility
- Check build logs for errors
- Verify all dependencies are installed

### Performance Issues

- Check bundle size
- Enable gzip compression
- Use CDN for static assets
- Enable caching headers

### Security Issues

- Update dependencies: `pnpm update`
- Run security audit: `pnpm audit`
- Enable HTTPS only
- Set security headers

## Rollback Procedure

### Vercel
```bash
vercel rollback
```

### Netlify
```bash
netlify deploy --prod --dir=dist
# Then select previous deployment
```

### Manual Rollback
```bash
git revert <commit-hash>
git push
# Redeploy
```

## Post-Deployment

1. **Verify Deployment**
   - Check if site is accessible
   - Verify all features work
   - Test on multiple browsers

2. **Monitor Performance**
   - Check error rates
   - Monitor response times
   - Track user analytics

3. **Backup & Recovery**
   - Setup automated backups
   - Test recovery procedure
   - Document recovery steps

## Support & Documentation

- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)
- [Railway Docs](https://docs.railway.app)
- [Docker Docs](https://docs.docker.com)

---

For more information, see [README.md](./README.md) and [ARCHITECTURE.md](./ARCHITECTURE.md).

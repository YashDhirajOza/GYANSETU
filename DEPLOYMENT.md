# GyanSetu — Deployment Guide

## Free Open-Source Hosting (Zero Cost)

### Frontend → Vercel (Free Tier)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy from D:\gyansetu\frontend
cd D:\gyansetu\frontend
npm run build
vercel deploy --prod
```
- Free URL: `https://gyansetu.vercel.app` (or custom domain)
- CDN + Edge: 100GB bandwidth/month free
- Automatic PWA service worker served from Vercel Edge Network

### Backend → Render.com (Free Tier)
```bash
# Push backend to GitHub, then connect to render.com
# Set build command: pip install -r requirements.txt
# Start command: uvicorn main:app --host 0.0.0.0 --port $PORT
```
- Free tier: 750 hours/month, 512MB RAM
- Cold starts after 15 min inactivity (acceptable for demo/pilot)

### Database → Supabase (Free Forever Tier)
```bash
# 1. Create account at supabase.com → New Project
# 2. Go to SQL Editor → paste D:\gyansetu\supabase\schema.sql → Run
# 3. Copy SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY to .env
```
- Free: 500MB storage, 2GB transfers/month, pgvector RAG included

### LLM → Groq (Free API)
```bash
# 1. Create account at console.groq.com
# 2. Generate API key
# 3. Add to backend .env: GROQ_API_KEY=gsk_...
```
- Free: 30 requests/minute, 14,400 requests/day
- Model: llama-3.3-70b-versatile (~300+ tokens/sec)

### Translation → Bhashini (Free Registration)
```bash
# 1. Register at bhashini.gov.in
# 2. Generate User ID + API Key
# 3. Add to backend .env: BHASHINI_USER_ID=... BHASHINI_API_KEY=...
```
- Free: Full 22 Indian language translation pipeline
- Fallback: Groq multilingual prompt if not configured

---

## Environment Variables

Create `D:\gyansetu\backend\.env`:
```env
GROQ_API_KEY=gsk_your_key_here
BHASHINI_USER_ID=your_bhashini_user_id
BHASHINI_API_KEY=your_bhashini_api_key
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

---

## Docker for Hugging Face Spaces (Alternative Backend)

```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "7860"]
```

Deploy to: `https://huggingface.co/spaces/gyansetu/backend`

---

## Cloudflare Pages (Alternative Frontend)
```bash
cd D:\gyansetu\frontend
npm run build
# Upload dist/ folder to Cloudflare Pages dashboard
```
- Free: Unlimited requests, Global CDN, Custom domain

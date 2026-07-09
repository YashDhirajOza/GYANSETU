# Production Deployment Architecture

## Recommended Production Stack (Cost-Effective)

### 1. Infrastructure Overview
```
┌─────────────────────────────────────────────────────────────────┐
│                    Cloudflare (CDN + Security)                  │
│  - DDoS Protection, WAF, SSL/TLS termination                   │
│  - Global edge caching for static assets                       │
└─────────────────┬───────────────────────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────────────────────┐
│              Frontend (Static Hosting)                          │
│  Vercel Pro ($20/mo) or Netlify Pro ($19/mo)                  │
│  - Automatic deployments from Git                              │
│  - Edge functions for dynamic content                          │
│  - Built-in analytics and performance monitoring               │
└─────────────────┬───────────────────────────────────────────────┘
                  │ API Calls
┌─────────────────▼───────────────────────────────────────────────┐
│                Backend API Service                              │
│  Railway ($5-20/mo) or Render Pro ($7-25/mo)                  │
│  - Auto-scaling based on demand                               │
│  - Health checks and automatic restarts                       │
│  - Environment variable management                             │
└─────────────────┬───────────────────────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────────────────────┐
│              Database & Storage                                 │
│  Supabase Pro ($25/mo)                                        │
│  - PostgreSQL with 8GB storage                                │
│  - Real-time subscriptions                                    │
│  - Row Level Security (RLS)                                   │
│  - Built-in auth and file storage                             │
└─────────────────────────────────────────────────────────────────┘

Total Monthly Cost: ~$70-85/mo for 1000+ concurrent users
```

### 2. Environment Configuration

```yaml
# docker-compose.prod.yml
version: '3.8'
services:
  backend:
    build: 
      context: ./backend
      dockerfile: Dockerfile.prod
    environment:
      - ENV=production
      - DATABASE_URL=${DATABASE_URL}
      - REDIS_URL=${REDIS_URL}
    ports:
      - "8000:8000"
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8000/health"]
      interval: 30s
      timeout: 10s
      retries: 3
    restart: unless-stopped
```

```dockerfile
# backend/Dockerfile.prod
FROM python:3.11-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .
EXPOSE 8000

# Use gunicorn for production
CMD ["gunicorn", "main:app", "-w", "4", "-k", "uvicorn.workers.UvicornWorker", "--bind", "0.0.0.0:8000"]
```

### 3. CI/CD Pipeline

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          
      - name: Test Frontend
        run: |
          cd frontend
          npm ci
          npm run lint
          npm run build
          
      - name: Setup Python
        uses: actions/setup-python@v4
        with:
          python-version: '3.11'
          
      - name: Test Backend
        run: |
          cd backend
          pip install -r requirements.txt
          python -m pytest tests/ -v

  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}

  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Deploy to Railway
        uses: bervProject/railway-deploy@v1.2.0
        with:
          railway_token: ${{ secrets.RAILWAY_TOKEN }}
          service: "gyansetu-api"
```

### 4. Monitoring & Alerting

```python
# backend/monitoring.py
from prometheus_client import Counter, Histogram, generate_latest
import time

# Metrics
REQUEST_COUNT = Counter('requests_total', 'Total requests', ['method', 'endpoint'])
REQUEST_LATENCY = Histogram('request_duration_seconds', 'Request latency')
BKT_CALCULATIONS = Counter('bkt_calculations_total', 'BKT calculations performed')

@app.middleware("http")
async def add_metrics_middleware(request: Request, call_next):
    start_time = time.time()
    
    response = await call_next(request)
    
    process_time = time.time() - start_time
    REQUEST_LATENCY.observe(process_time)
    REQUEST_COUNT.labels(method=request.method, endpoint=str(request.url.path)).inc()
    
    return response

@app.get("/metrics")
async def metrics():
    return Response(generate_latest(), media_type="text/plain")
```

### 5. Database Backup Strategy

```sql
-- Automated backups via Supabase
-- Point-in-time recovery available
-- Consider additional backup to AWS S3 for critical data

CREATE OR REPLACE FUNCTION backup_critical_data()
RETURNS void AS $$
BEGIN
    -- Export anonymized student progress data
    COPY (
        SELECT 
            student_id,
            skill_id,
            p_mastery,
            attempts_count,
            DATE(last_updated) as date_updated
        FROM mastery_state
        WHERE last_updated > NOW() - INTERVAL '30 days'
    ) TO '/tmp/mastery_backup.csv' WITH CSV HEADER;
END;
$$ LANGUAGE plpgsql;

-- Schedule via pg_cron extension
SELECT cron.schedule('daily-backup', '0 2 * * *', 'SELECT backup_critical_data()');
```

## Load Testing & Capacity Planning

### 1. Performance Benchmarks
```bash
# Use Apache Bench for API load testing
ab -n 1000 -c 10 -H "Authorization: Bearer token" \
   http://api.gyansetu.in/attempt

# Expected results for production:
# - 95th percentile response time: < 200ms
# - Throughput: > 50 requests/second
# - Error rate: < 0.1%
```

### 2. Scaling Triggers
```python
# Auto-scaling configuration
SCALING_RULES = {
    "cpu_threshold": 70,  # Scale up if CPU > 70% for 5 minutes
    "memory_threshold": 80,  # Scale up if memory > 80%
    "response_time_threshold": 500,  # Scale up if avg response time > 500ms
    "min_instances": 2,
    "max_instances": 10
}
```
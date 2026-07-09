# Production Performance Optimizations

## Frontend Optimizations

### 1. Code Splitting & Lazy Loading
```typescript
// frontend/src/App.tsx - Implement route-based code splitting
import { lazy, Suspense } from 'react';

const TeacherDashboard = lazy(() => import('./components/TeacherDashboard'));
const SimulationLab = lazy(() => import('./components/simulations/SimulationLab'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/teacher" element={<TeacherDashboard />} />
        <Route path="/simulation/:type" element={<SimulationLab />} />
      </Routes>
    </Suspense>
  );
}
```

### 2. Service Worker for Offline Support
```typescript
// frontend/public/sw.js
const CACHE_NAME = 'gyansetu-v1';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/assets/main.js',
  '/assets/main.css',
  // Add all curriculum data
  '/data/curriculum.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_ASSETS))
  );
});

self.addEventListener('fetch', (event) => {
  // Implement cache-first strategy for curriculum data
  // Network-first for user progress data
});
```

### 3. Bundle Size Optimization
```json
// frontend/vite.config.ts additions
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          math: ['katex'],
          ui: ['lucide-react']
        }
      }
    },
    chunkSizeWarningLimit: 500
  },
  optimizeDeps: {
    include: ['katex', 'react', 'react-dom']
  }
});
```

## Backend Optimizations

### 1. Database Query Optimization
```sql
-- Add proper indexes to Supabase schema
CREATE INDEX CONCURRENTLY idx_attempts_student_skill 
ON attempts(student_id, module_id, created_at DESC);

CREATE INDEX CONCURRENTLY idx_mastery_state_student 
ON mastery_state(student_id, skill_id);

-- Materialized view for teacher dashboard
CREATE MATERIALIZED VIEW teacher_dashboard_cache AS
SELECT 
  s.class_id,
  s.id as student_id,
  s.alias,
  sk.id as skill_id,
  sk.name,
  COALESCE(ms.p_mastery, sk.p_l0) as current_mastery,
  ms.attempts_count,
  ms.last_updated
FROM students s
CROSS JOIN skills sk
LEFT JOIN mastery_state ms ON s.id = ms.student_id AND sk.id = ms.skill_id;

-- Refresh every 5 minutes
CREATE OR REPLACE FUNCTION refresh_dashboard_cache()
RETURNS void AS $$
BEGIN
  REFRESH MATERIALIZED VIEW teacher_dashboard_cache;
END;
$$ LANGUAGE plpgsql;
```

### 2. API Response Caching
```python
# backend/main.py - Add Redis caching
from functools import lru_cache
import asyncio
from typing import Optional

@lru_cache(maxsize=1000)
async def get_cached_module(module_id: str, language: str) -> Optional[dict]:
    """Cache curriculum modules to reduce DB hits"""
    # Implementation here
    pass

# Add response caching for static content
from fastapi_cache import FastAPICache
from fastapi_cache.backends.redis import RedisBackend

@app.on_event("startup")
async def startup():
    redis = aioredis.from_url("redis://localhost", encoding="utf8")
    FastAPICache.init(RedisBackend(redis), prefix="gyansetu-cache")
```

### 3. Database Connection Pooling
```python
# backend/db.py - Optimize Supabase client
from supabase import create_client
import asyncpg
from typing import Optional

class DatabaseManager:
    def __init__(self):
        self.pool: Optional[asyncpg.Pool] = None
        
    async def init_pool(self):
        self.pool = await asyncpg.create_pool(
            DATABASE_URL,
            min_size=5,
            max_size=20,
            command_timeout=60
        )
    
    async def execute_query(self, query: str, *args):
        async with self.pool.acquire() as connection:
            return await connection.fetch(query, *args)
```

## Monitoring & Analytics

### 1. Performance Monitoring
```typescript
// frontend/src/utils/analytics.ts
class PerformanceMonitor {
  static trackPageLoad(pageName: string) {
    const navigationTiming = performance.getEntriesByType('navigation')[0];
    const loadTime = navigationTiming.loadEventEnd - navigationTiming.loadEventStart;
    
    // Send to analytics service
    this.sendMetric('page_load_time', loadTime, { page: pageName });
  }
  
  static trackBKTCalculation(skillId: string, calculationTime: number) {
    this.sendMetric('bkt_calculation_time', calculationTime, { skill: skillId });
  }
}
```

### 2. Error Tracking
```python
# backend/main.py - Add error tracking
import logging
from fastapi import Request
import traceback

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    # Log the error with context
    logger.error(f"Unhandled exception: {traceback.format_exc()}")
    
    # Don't expose internal errors to users
    return JSONResponse(
        status_code=500,
        content={"message": "Internal server error"}
    )
```
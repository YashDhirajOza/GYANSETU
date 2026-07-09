# GyanSetu Security & Privacy Checklist for Production

## 🚨 Critical Security Issues to Address

### 1. Children's Data Protection (COPPA/GDPR Compliance)
- [ ] Implement data minimization - collect only necessary data
- [ ] Add parental consent mechanisms for users under 13
- [ ] Ensure data retention policies (auto-delete after inactivity)
- [ ] Add "right to be forgotten" functionality

### 2. Authentication & Authorization
- [ ] Implement proper JWT token management with refresh tokens
- [ ] Add role-based access control (Student/Teacher/Admin)
- [ ] Enable Supabase Row Level Security (RLS) policies
- [ ] Add session timeout and concurrent login limits

### 3. API Security
```python
# backend/middleware/security.py
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhosts import TrustedHostMiddleware
import httpx
import time

app = FastAPI()

# Rate limiting middleware
class RateLimitMiddleware:
    def __init__(self, calls: int = 100, period: int = 3600):
        self.calls = calls
        self.period = period
        self.requests = {}
    
    async def __call__(self, request, call_next):
        client_ip = request.client.host
        now = time.time()
        
        if client_ip not in self.requests:
            self.requests[client_ip] = []
        
        # Clean old requests
        self.requests[client_ip] = [
            req_time for req_time in self.requests[client_ip] 
            if now - req_time < self.period
        ]
        
        if len(self.requests[client_ip]) >= self.calls:
            raise HTTPException(429, "Rate limit exceeded")
        
        self.requests[client_ip].append(now)
        response = await call_next(request)
        return response

# Add security headers
app.add_middleware(TrustedHostMiddleware, allowed_hosts=["*.gyansetu.in", "localhost"])
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://gyansetu.in"],  # Never use * in production
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)
```

### 4. Input Validation & Sanitization
- [ ] Sanitize all user inputs (especially free-text doubt solving)
- [ ] Validate file uploads (if any)
- [ ] Implement SQL injection protection
- [ ] Add XSS protection for user-generated content

### 5. Environment & Secrets Management
```bash
# .env.production (never commit this)
SUPABASE_URL=your_production_url
SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_key
BHASHINI_API_KEY=your_bhashini_key
GEMINI_API_KEY=your_gemini_key
ENCRYPT_SECRET_KEY=your_32_byte_encryption_key
```
# MarketMitra AI - Design Document

## 1. System Architecture

### Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     Presentation Layer                       │
│     Mobile App (React Native)  |  Web App (React.js)        │
└─────────────────────────────────────────────────────────────┘
                            │
                    ┌───────▼────────┐
                    │  API Gateway   │
                    └───────┬────────┘
                            │
┌─────────────────────────────────────────────────────────────┐
│                  Microservices Layer                         │
│  Auth | User | Poster Gen | Image Proc | Social | Language  │
└─────────────────────────────────────────────────────────────┘
                            │
┌─────────────────────────────────────────────────────────────┐
│              Data Layer & External Services                  │
│  PostgreSQL | Redis | S3 | OpenAI | Facebook | Instagram    │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. High-Level Design

### Core Components

**Frontend**: React Native (mobile), React.js (web) with Redux Toolkit for state management

**API Gateway**: Kong/NGINX for routing, rate limiting, JWT authentication

**Microservices**:
- Auth Service: Authentication and authorization
- User Service: Profile and preferences management
- Image Processing: Validation, enhancement, optimization
- Poster Generation: AI-powered poster orchestration
- Language Service: Multi-language support
- Social Media Service: Platform integrations

**Data Storage**:
- PostgreSQL: User data, posters, metadata
- Redis: Caching, sessions, rate limiting
- AWS S3: Image and poster storage

**External APIs**: OpenAI/Gemini (text), Stable Diffusion (images), Social Media APIs

---

## 3. Data Flow

### Poster Generation Flow

```
User Upload → Image Validation → S3 Storage
                    ↓
         Poster Generation Service
                    ↓
    ┌───────────────┼───────────────┐
    ↓               ↓               ↓
OpenAI API    Image Enhancement  Template Engine
    └───────────────┼───────────────┘
                    ↓
         Generate Variations → S3 → Return to User
```

### Process Steps

1. User uploads image and enters product details
2. API Gateway authenticates and routes request
3. Image Processing validates and enhances image
4. Poster Generation Service:
   - Calls OpenAI for marketing text
   - Applies design templates
   - Creates 3-5 poster variations
5. Posters saved to S3, metadata to PostgreSQL
6. URLs returned to user via WebSocket

---

## 4. Technology Stack

### Frontend
- React Native 0.72+ (mobile), React.js 18+ (web)
- Redux Toolkit, React Navigation, Material-UI
- Axios for HTTP requests

### Backend
- Node.js 18+ with Express.js OR Python 3.11+ with FastAPI
- Kong/NGINX API Gateway
- RabbitMQ/AWS SQS for async processing
- Swagger/OpenAPI 3.0 documentation

### AI/ML
- OpenAI GPT-4 / Google Gemini (text generation)
- Stable Diffusion (image enhancement)
- OpenCV / Pillow (image processing)

### Database & Storage
- PostgreSQL 15+ with PgBouncer
- Redis 7+ for caching
- AWS S3 with CloudFront CDN

### DevOps
- Docker, Kubernetes/AWS ECS
- GitHub Actions CI/CD
- CloudWatch, ELK Stack, Sentry
- AWS (primary cloud provider)

---

## 5. Database Design

### Schema

```sql
users (user_id PK, phone_number, email, password_hash, preferred_language, created_at)

user_profiles (profile_id PK, user_id FK, full_name, business_name, location, contact_info)

products (product_id PK, user_id FK, product_name, description, price, category, original_image_url, created_at)

posters (poster_id PK, product_id FK, user_id FK, poster_url, template_id, language, status, created_at)

social_media_accounts (account_id PK, user_id FK, platform, access_token, refresh_token, expires_at)

poster_publications (publication_id PK, poster_id FK, account_id FK, platform_post_id, published_at, status)

templates (template_id PK, template_name, category, layout_config JSON, is_active)
```

### Key Indexes
```sql
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_posters_user_id ON posters(user_id);
CREATE INDEX idx_posters_created_at ON posters(created_at DESC);
CREATE INDEX idx_products_category ON products(category);
```

---

## 6. API Design

### Endpoints

**Authentication**
```
POST /api/v1/auth/register
POST /api/v1/auth/login
POST /api/v1/auth/refresh-token
```

**Users**
```
GET  /api/v1/users/profile
PUT  /api/v1/users/profile
```

**Products**
```
POST   /api/v1/products
GET    /api/v1/products
GET    /api/v1/products/:id
DELETE /api/v1/products/:id
```

**Posters**
```
POST   /api/v1/posters/generate
GET    /api/v1/posters
GET    /api/v1/posters/:id
DELETE /api/v1/posters/:id
```

**Social Media**
```
POST   /api/v1/social/connect/:platform
POST   /api/v1/social/publish
GET    /api/v1/social/accounts
```

### Sample Request/Response

**POST /api/v1/posters/generate**

Request:
```json
{
  "product_name": "हस्तनिर्मित मिट्टी के बर्तन",
  "price": 500,
  "contact": "+91-9876543210",
  "language": "hi",
  "category": "handicrafts",
  "image_url": "https://s3.../image.jpg"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "poster_id": "poster_789012",
    "variations": [
      {
        "variation_id": "var_001",
        "poster_url": "https://s3.../poster_var1.jpg",
        "template_name": "Modern Minimal"
      }
    ],
    "processing_time_ms": 2850
  }
}
```

### Authentication & Rate Limiting

- JWT Bearer tokens (1 hour expiry)
- Rate limits: 100 req/min (general), 10 req/hour (poster generation)

---

## 7. Deployment Plan

### Development Environment
```yaml
# docker-compose.yml
services:
  postgres:
    image: postgres:15
    ports: ["5432:5432"]
  
  redis:
    image: redis:7
    ports: ["6379:6379"]
  
  api-gateway:
    build: ./api-gateway
    ports: ["8080:8080"]
```

### Staging Environment
- AWS ECS containers
- RDS PostgreSQL (db.t3.medium)
- ElastiCache Redis
- S3 + CloudFront CDN

### Production Environment

**Infrastructure**:
- Multi-AZ deployment with auto-scaling (2-10 instances)
- Application Load Balancer
- RDS PostgreSQL Multi-AZ (db.t3.large)
- ElastiCache Redis cluster
- S3 with versioning + CloudFront

**CI/CD Pipeline**:
1. Push to main branch
2. Run automated tests
3. Build Docker images
4. Push to ECR
5. Deploy to ECS with blue-green strategy
6. Run smoke tests

**Monitoring**:
- CloudWatch for metrics
- ELK Stack for logging
- Sentry for error tracking
- PagerDuty for alerts

**Key Metrics**: API response time, poster generation success rate, error rate, cache hit ratio

**Security**:
- VPC with private subnets
- TLS 1.3 encryption
- AWS Secrets Manager
- WAF + DDoS protection

**Backup**:
- Daily automated RDS backups (7-day retention)
- S3 versioning with Glacier lifecycle
- RTO: 4 hours, RPO: 1 hour

---

## 8. Performance Optimization

- Redis caching for templates and frequent queries
- CDN for static assets and posters
- Database connection pooling (max 20)
- Read replicas for heavy read operations
- Image compression and WebP format
- Lazy loading and progressive images

---

## 9. Future Enhancements

- GraphQL API for flexible queries
- Real-time collaboration features
- ML-based template recommendations
- Offline PWA support
- Video poster generation
- A/B testing framework
- Analytics dashboard

---

**Document Version**: 1.0  
**Last Updated**: February 15, 2026  
**Status**: Ready for Implementation

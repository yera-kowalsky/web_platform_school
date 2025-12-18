# Quick Start Guide - Spectrum Platform Backend

## Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose (recommended)
- MongoDB (if not using Docker)
- Redis (if not using Docker)
- RabbitMQ (if not using Docker)

## Option 1: Using Docker Compose (Recommended)

### 1. Start all services

```bash
cd backend
docker-compose up -d
```

This will start:
- MongoDB on port 27017
- Redis on port 6379
- RabbitMQ on port 5672 (Management UI on 15672)
- All 7 microservices

### 2. Check service status

```bash
docker-compose ps
```

### 3. View logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f api-gateway
```

### 4. Stop services

```bash
docker-compose down
```

## Option 2: Manual Setup

### 1. Install dependencies

```bash
cd backend
npm install
```

### 2. Install dependencies for each service

```bash
cd services/api-gateway && npm install && cd ../..
cd services/auth-service && npm install && cd ../..
cd services/user-service && npm install && cd ../..
cd services/request-service && npm install && cd ../..
cd services/approval-service && npm install && cd ../..
cd services/notification-service && npm install && cd ../..
cd services/analytics-service && npm install && cd ../..
```

### 3. Set up environment variables

Create `.env` files in each service directory (see `.env.example` files).

### 4. Start MongoDB, Redis, and RabbitMQ

Make sure MongoDB, Redis, and RabbitMQ are running locally.

### 5. Start all services

```bash
# From backend root
npm run dev
```

Or start each service individually:

```bash
# Terminal 1
cd services/api-gateway && npm run dev

# Terminal 2
cd services/auth-service && npm run dev

# Terminal 3
cd services/user-service && npm run dev

# Terminal 4
cd services/request-service && npm run dev

# Terminal 5
cd services/approval-service && npm run dev

# Terminal 6
cd services/notification-service && npm run dev

# Terminal 7
cd services/analytics-service && npm run dev
```

## Testing the API

### 1. Health Check

```bash
curl http://localhost:3000/health
```

### 2. Register a User

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@spectrum.edu.kz",
    "fullName": "Test User",
    "position": "Teacher",
    "department": "Education",
    "phone": "87001234567",
    "office": "101",
    "password": "AAaa1234"
  }'
```

### 3. Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@spectrum.edu.kz",
    "password": "AAaa1234"
  }'
```

Save the token from the response.

### 4. Get Current User

```bash
curl http://localhost:3000/api/users/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 5. Create a Request

```bash
curl -X POST http://localhost:3000/api/requests \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "IT Поддержка",
    "typeId": "it-support",
    "details": {
      "problems": ["Проблема с компьютером"],
      "description": "Не включается"
    },
    "priority": "high"
  }'
```

## Service URLs

- **API Gateway**: http://localhost:3000
- **Auth Service**: http://localhost:3001
- **User Service**: http://localhost:3002
- **Request Service**: http://localhost:3003
- **Approval Service**: http://localhost:3004
- **Notification Service**: http://localhost:3005
- **Analytics Service**: http://localhost:3006

## Database Access

### MongoDB
- **Connection String**: `mongodb://admin:password123@localhost:27017`
- **Databases**: 
  - spectrum_auth
  - spectrum_users
  - spectrum_requests
  - spectrum_approvals
  - spectrum_notifications
  - spectrum_analytics

### Redis
- **URL**: `redis://localhost:6379`

### RabbitMQ Management
- **URL**: http://localhost:15672
- **Username**: admin
- **Password**: admin123

## Troubleshooting

### Services not starting
1. Check if ports are already in use
2. Verify Docker is running (if using Docker)
3. Check service logs: `docker-compose logs SERVICE_NAME`

### Database connection errors
1. Verify MongoDB is running
2. Check connection string in environment variables
3. Verify credentials

### Authentication errors
1. Check JWT_SECRET is set in all services
2. Verify token is being sent in Authorization header
3. Check token expiration

## Next Steps

1. Review the [Architecture Documentation](./ARCHITECTURE.md)
2. Check [API Documentation](./README.md#api-endpoints)
3. Set up your frontend to connect to the API Gateway
4. Configure production environment variables
5. Set up monitoring and logging


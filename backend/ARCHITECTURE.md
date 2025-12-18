# Spectrum Platform - Microservices Architecture

## Overview

The Spectrum Platform backend is built using a microservices architecture pattern, where each service is responsible for a specific business domain. This architecture provides scalability, maintainability, and allows independent deployment of services.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend (React)                        │
└───────────────────────────┬───────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      API Gateway (3000)                       │
│  - Routing                                                  │
│  - Authentication Middleware                                │
│  - Rate Limiting                                            │
│  - CORS                                                     │
└───────────┬─────────────────────────────────────────────────┘
            │
    ┌───────┼───────┬───────────┬───────────┬───────────┐
    │       │       │           │           │           │
    ▼       ▼       ▼           ▼           ▼           ▼
┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐
│  Auth  │ │  User  │ │ Request │ │Approval │ │Notify   │ │Analytics│
│ (3001) │ │ (3002) │ │ (3003)  │ │ (3004)  │ │ (3005)  │ │ (3006)  │
└────────┘ └────────┘ └────────┘ └────────┘ └────────┘ └────────┘
    │         │         │           │           │           │
    └─────────┴─────────┴───────────┴───────────┴───────────┘
                            │
                ┌───────────┼───────────┐
                ▼           ▼           ▼
            ┌────────┐ ┌────────┐ ┌────────┐
            │ MongoDB│ │  Redis │ │RabbitMQ│
            └────────┘ └────────┘ └────────┘
```

## Services

### 1. API Gateway (Port 3000)
**Purpose**: Single entry point for all client requests

**Responsibilities**:
- Route requests to appropriate microservices
- Handle authentication/authorization
- Rate limiting
- CORS configuration
- Request/response transformation

**Technology**: Express.js with http-proxy-middleware

### 2. Auth Service (Port 3001)
**Purpose**: Authentication and authorization

**Responsibilities**:
- User registration
- User login/logout
- JWT token generation and validation
- Password reset
- Session management

**Database**: MongoDB (spectrum_auth)
**Technology**: Express.js, Mongoose, JWT, bcrypt

### 3. User Service (Port 3002)
**Purpose**: User management

**Responsibilities**:
- User profile management
- User CRUD operations
- Role management
- User search and filtering

**Database**: MongoDB (spectrum_users)
**Technology**: Express.js, Mongoose

### 4. Request Service (Port 3003)
**Purpose**: Request management

**Responsibilities**:
- Create, read, update, delete requests
- Request type management
- Request filtering and search
- Request status management

**Database**: MongoDB (spectrum_requests)
**Technology**: Express.js, Mongoose
**Communication**: Publishes events to RabbitMQ

### 5. Approval Service (Port 3004)
**Purpose**: Approval workflow management

**Responsibilities**:
- Approval workflow engine
- Approval route configuration
- Approval actions (approve, reject, send back)
- Approval history tracking
- Workflow state management

**Database**: MongoDB (spectrum_approvals)
**Technology**: Express.js, Mongoose
**Communication**: Consumes events from RabbitMQ, calls Notification Service

### 6. Notification Service (Port 3005)
**Purpose**: Notification management

**Responsibilities**:
- Create notifications
- Mark notifications as read
- Notification delivery
- Real-time notifications (future: WebSocket/SSE)

**Database**: MongoDB (spectrum_notifications)
**Cache**: Redis (for real-time notifications)
**Technology**: Express.js, Mongoose, Redis

### 7. Analytics Service (Port 3006)
**Purpose**: Analytics and reporting

**Responsibilities**:
- Dashboard statistics
- Request analytics
- Department statistics
- Report generation

**Database**: MongoDB (spectrum_analytics)
**Technology**: Express.js, Mongoose
**Communication**: Aggregates data from Request and Approval services

## Data Flow

### Request Creation Flow
1. Frontend → API Gateway → Request Service
2. Request Service creates request in database
3. Request Service publishes event to RabbitMQ
4. Approval Service consumes event
5. Approval Service initializes approval workflow
6. Approval Service creates notification via Notification Service

### Approval Flow
1. Approver → API Gateway → Approval Service
2. Approval Service processes approval action
3. Approval Service updates approval history
4. Approval Service updates request status (via Request Service)
5. Approval Service creates notification (via Notification Service)
6. If next approver exists, workflow continues; otherwise, request is completed

## Communication Patterns

### Synchronous Communication
- HTTP/REST for direct service-to-service calls
- Used for: Request status updates, Notification creation

### Asynchronous Communication
- RabbitMQ message queue
- Used for: Request creation events, Approval workflow events

### Caching
- Redis for session management and real-time data
- Used for: User sessions, Notification counts

## Database Strategy

Each service has its own MongoDB database:
- **spectrum_auth**: Authentication data
- **spectrum_users**: User profiles
- **spectrum_requests**: Requests
- **spectrum_approvals**: Approval workflows and history
- **spectrum_notifications**: Notifications
- **spectrum_analytics**: Analytics data (optional, can aggregate from other services)

## Security

1. **JWT Authentication**: All services validate JWT tokens
2. **API Gateway**: Centralized authentication middleware
3. **Password Hashing**: bcrypt with salt rounds
4. **Rate Limiting**: Applied at API Gateway level
5. **CORS**: Configured for frontend origin only

## Deployment

### Docker Compose
All services are containerized and can be deployed using Docker Compose:
```bash
docker-compose up -d
```

### Environment Variables
Each service has its own environment configuration:
- Database connections
- Service URLs
- JWT secrets
- Port numbers

## Scalability

- **Horizontal Scaling**: Each service can be scaled independently
- **Load Balancing**: API Gateway can be load balanced
- **Database Sharding**: MongoDB supports sharding for large datasets
- **Caching**: Redis reduces database load

## Monitoring & Logging

- Each service logs to stdout
- Health check endpoints: `/health`
- Error handling middleware in each service

## Future Enhancements

1. **Service Mesh**: Implement Istio or Linkerd for service-to-service communication
2. **API Gateway**: Consider Kong or AWS API Gateway for production
3. **Message Queue**: Add more sophisticated event handling
4. **Monitoring**: Add Prometheus and Grafana
5. **Tracing**: Add distributed tracing with Jaeger
6. **Real-time**: WebSocket support for real-time notifications


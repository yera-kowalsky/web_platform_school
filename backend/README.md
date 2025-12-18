# Spectrum Platform - Microservices Backend

This is the microservices backend architecture for the Spectrum Platform request management system.

## Architecture Overview

The backend consists of 7 microservices:

1. **API Gateway** (Port 3000) - Single entry point, routing, authentication middleware
2. **Auth Service** (Port 3001) - Authentication, JWT tokens, user sessions
3. **User Service** (Port 3002) - User management, profiles
4. **Request Service** (Port 3003) - Request CRUD operations, request types
5. **Approval Service** (Port 3004) - Approval workflows, route management
6. **Notification Service** (Port 3005) - Notifications management
7. **Analytics Service** (Port 3006) - Statistics, dashboards, reports

## Technology Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: MongoDB
- **Cache**: Redis
- **Message Queue**: RabbitMQ
- **Authentication**: JWT
- **Containerization**: Docker & Docker Compose

## Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose
- MongoDB (or use Docker)
- Redis (or use Docker)
- RabbitMQ (or use Docker)

## Quick Start

### Using Docker Compose (Recommended)

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

### Manual Setup

```bash
# Install dependencies
npm install

# Start all services in development mode
npm run dev

# Build all services
npm run build
```

## Service Details

### API Gateway
- Routes requests to appropriate microservices
- Handles authentication middleware
- Load balancing and rate limiting
- CORS configuration

### Auth Service
- User registration and login
- JWT token generation and validation
- Password reset functionality
- Session management

### User Service
- User profile management
- User CRUD operations
- Role and permission management

### Request Service
- Create, read, update, delete requests
- Request type management
- Request filtering and search

### Approval Service
- Approval workflow engine
- Route configuration management
- Approval actions (approve, reject, send back)
- Workflow state management

### Notification Service
- Create notifications
- Mark notifications as read
- Notification delivery
- Real-time notifications (via WebSocket/SSE)

### Analytics Service
- Request statistics
- Dashboard data aggregation
- Reporting functionality
- Performance metrics

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `POST /api/auth/refresh` - Refresh token
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password

### Users
- `GET /api/users/me` - Get current user
- `PUT /api/users/me` - Update current user
- `GET /api/users` - List users (admin)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user (admin)

### Requests
- `GET /api/requests` - List requests
- `POST /api/requests` - Create request
- `GET /api/requests/:id` - Get request by ID
- `PUT /api/requests/:id` - Update request
- `DELETE /api/requests/:id` - Delete request
- `GET /api/requests/types` - Get request types

### Approvals
- `POST /api/approvals/:requestId/approve` - Approve request
- `POST /api/approvals/:requestId/reject` - Reject request
- `POST /api/approvals/:requestId/send-back` - Send back for revision
- `GET /api/approvals/routes` - Get approval routes
- `POST /api/approvals/routes` - Create approval route
- `PUT /api/approvals/routes/:id` - Update approval route

### Notifications
- `GET /api/notifications` - Get user notifications
- `PUT /api/notifications/:id/read` - Mark as read
- `PUT /api/notifications/read-all` - Mark all as read

### Analytics
- `GET /api/analytics/dashboard` - Get dashboard data
- `GET /api/analytics/statistics` - Get statistics
- `GET /api/analytics/reports` - Generate reports

## Environment Variables

Each service has its own `.env` file. See individual service READMEs for details.

## Development

Each service is in its own directory under `services/`. They can be developed independently.

## Testing

```bash
# Run tests for all services
npm test

# Run tests for specific service
cd services/auth-service && npm test
```

## Deployment

See deployment documentation in each service directory.

## License

Private - Spectrum International School


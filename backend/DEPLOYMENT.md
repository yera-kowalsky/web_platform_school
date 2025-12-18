# Deployment Guide - Spectrum Platform Backend

## Deployment Options

Yes, the microservices backend requires server infrastructure to run. Here are the available deployment options:

## Option 1: Traditional Server (VPS/Dedicated Server)

### Requirements
- **Server**: Linux-based VPS or dedicated server (Ubuntu 20.04+ recommended)
- **Resources**: 
  - Minimum: 2 CPU cores, 4GB RAM, 20GB storage
  - Recommended: 4 CPU cores, 8GB RAM, 50GB storage
- **Software**: Docker and Docker Compose installed

### Deployment Steps

1. **SSH into your server**
   ```bash
   ssh user@your-server-ip
   ```

2. **Install Docker and Docker Compose**
   ```bash
   # Ubuntu/Debian
   curl -fsSL https://get.docker.com -o get-docker.sh
   sh get-docker.sh
   sudo usermod -aG docker $USER
   ```

3. **Clone your repository**
   ```bash
   git clone your-repo-url
   cd backend
   ```

4. **Configure environment variables**
   ```bash
   # Edit docker-compose.yml with production values
   # Set JWT_SECRET, database passwords, etc.
   ```

5. **Start services**
   ```bash
   docker-compose up -d
   ```

6. **Set up reverse proxy (Nginx)**
   ```nginx
   server {
       listen 80;
       server_name api.yourdomain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }
   ```

7. **Set up SSL (Let's Encrypt)**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d api.yourdomain.com
   ```

### Providers
- **DigitalOcean**: Droplets starting at $6/month
- **Linode**: Instances starting at $5/month
- **Vultr**: VPS starting at $6/month
- **AWS EC2**: t3.micro (free tier eligible)
- **Google Cloud Compute Engine**: e2-micro (free tier eligible)

---

## Option 2: Cloud Platform (AWS, Azure, GCP)

### AWS Deployment

#### Using AWS ECS (Elastic Container Service)

1. **Create ECR repositories** for each service
2. **Build and push Docker images**
   ```bash
   aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin YOUR_ACCOUNT.dkr.ecr.us-east-1.amazonaws.com
   docker build -t api-gateway ./services/api-gateway
   docker tag api-gateway:latest YOUR_ACCOUNT.dkr.ecr.us-east-1.amazonaws.com/api-gateway:latest
   docker push YOUR_ACCOUNT.dkr.ecr.us-east-1.amazonaws.com/api-gateway:latest
   ```

3. **Create ECS Task Definitions** for each service
4. **Set up Application Load Balancer**
5. **Configure RDS (MongoDB Atlas)** or use DocumentDB
6. **Set up ElastiCache** for Redis
7. **Configure Amazon MQ** for RabbitMQ

#### Using AWS EKS (Kubernetes)

1. **Create EKS cluster**
   ```bash
   eksctl create cluster --name spectrum-platform --region us-east-1
   ```

2. **Deploy using Kubernetes manifests** (see Option 3)

### Azure Deployment

1. **Azure Container Instances (ACI)** - Simple container hosting
2. **Azure Kubernetes Service (AKS)** - Full Kubernetes
3. **Azure Container Apps** - Serverless containers

### Google Cloud Platform

1. **Cloud Run** - Serverless containers
2. **Google Kubernetes Engine (GKE)** - Managed Kubernetes
3. **Compute Engine** - Traditional VMs

---

## Option 3: Kubernetes (Self-Managed or Managed)

### Requirements
- Kubernetes cluster (1.20+)
- kubectl configured
- Helm (optional, for easier deployment)

### Deployment Steps

1. **Create Kubernetes manifests** for each service
2. **Deploy MongoDB, Redis, RabbitMQ** (or use managed services)
3. **Deploy services**
   ```bash
   kubectl apply -f k8s/
   ```

4. **Set up Ingress** for external access
5. **Configure LoadBalancer** or use Ingress Controller

### Managed Kubernetes Providers
- **AWS EKS**: ~$0.10/hour for control plane
- **Google GKE**: ~$0.10/hour for control plane
- **Azure AKS**: ~$0.10/hour for control plane
- **DigitalOcean Kubernetes**: $12/month for basic cluster
- **Linode Kubernetes**: $10/month for basic cluster

---

## Option 4: Docker Hosting Platforms

### Fly.io
- **Pricing**: Free tier available, then pay-as-you-go
- **Deployment**: Simple Docker deployment
- **Features**: Global edge network, automatic SSL

### Railway
- **Pricing**: $5/month + usage
- **Deployment**: Connect GitHub, auto-deploy
- **Features**: Automatic deployments, built-in databases

### Render
- **Pricing**: Free tier available
- **Deployment**: Docker or native
- **Features**: Auto-SSL, zero-downtime deployments

### Heroku (with Docker)
- **Pricing**: $7/month per dyno
- **Deployment**: Container registry
- **Note**: More expensive for multiple services

---

## Option 5: Serverless (Limited Support)

### AWS Lambda + API Gateway
- **Pros**: Pay per request, auto-scaling
- **Cons**: Cold starts, 15-minute timeout, complex setup
- **Note**: Not ideal for microservices with persistent connections

### Azure Functions
- Similar to AWS Lambda
- Better for event-driven architectures

---

## Recommended Deployment Strategy

### For Development/Testing
- **Option**: Docker Compose on a VPS
- **Cost**: $5-10/month
- **Provider**: DigitalOcean, Linode, or Vultr

### For Production (Small to Medium Scale)
- **Option**: Kubernetes on managed platform
- **Cost**: $50-200/month
- **Provider**: DigitalOcean Kubernetes or AWS EKS
- **Benefits**: Auto-scaling, high availability, easy updates

### For Production (Large Scale)
- **Option**: Full cloud platform (AWS/Azure/GCP)
- **Cost**: $200-1000+/month
- **Benefits**: Managed databases, CDN, monitoring, security

---

## Infrastructure Requirements

### Minimum Production Setup

1. **Application Servers**
   - 7 microservices (can run on fewer servers with Docker)
   - Minimum: 2 servers for high availability
   - Recommended: 3+ servers

2. **Database**
   - MongoDB: Managed service (MongoDB Atlas) or self-hosted
   - Redis: Managed service (Redis Cloud) or self-hosted
   - RabbitMQ: Managed service or self-hosted

3. **Load Balancer**
   - Nginx, HAProxy, or cloud load balancer
   - SSL/TLS termination

4. **Monitoring**
   - Application monitoring (Prometheus + Grafana)
   - Log aggregation (ELK Stack or cloud logging)

---

## Cost Estimates

### Small Scale (100-1000 users)
- **VPS with Docker**: $10-20/month
- **Managed Database**: $10-25/month
- **Domain + SSL**: $1-2/month
- **Total**: ~$25-50/month

### Medium Scale (1000-10000 users)
- **Kubernetes Cluster**: $50-100/month
- **Managed Databases**: $50-100/month
- **Load Balancer**: $10-20/month
- **Monitoring**: $10-20/month
- **Total**: ~$150-300/month

### Large Scale (10000+ users)
- **Cloud Platform**: $200-500/month
- **Managed Services**: $100-300/month
- **CDN**: $20-50/month
- **Monitoring & Logging**: $50-100/month
- **Total**: ~$400-1000+/month

---

## Quick Start: Deploy to VPS

### Step-by-Step

1. **Get a VPS** (DigitalOcean, Linode, etc.)
2. **SSH into server**
   ```bash
   ssh root@your-server-ip
   ```

3. **Install Docker**
   ```bash
   curl -fsSL https://get.docker.com -o get-docker.sh
   sh get-docker.sh
   ```

4. **Clone and deploy**
   ```bash
   git clone your-repo
   cd backend
   # Edit docker-compose.yml with production settings
   docker-compose up -d
   ```

5. **Set up Nginx** (reverse proxy)
6. **Configure SSL** with Let's Encrypt
7. **Set up monitoring** (optional)

---

## Environment Variables for Production

Create `.env` files or use environment variable management:

```bash
# Production JWT Secret (use strong random string)
JWT_SECRET=your-very-strong-secret-key-here

# Database URLs
MONGODB_URI=mongodb://user:password@mongodb-host:27017/spectrum_platform?authSource=admin

# Service URLs (internal)
AUTH_SERVICE_URL=http://auth-service:3001
USER_SERVICE_URL=http://user-service:3002
# ... etc

# Frontend URL
FRONTEND_URL=https://yourdomain.com
```

---

## Security Checklist

- [ ] Use strong JWT secrets
- [ ] Enable HTTPS/SSL
- [ ] Set up firewall rules
- [ ] Use managed databases with encryption
- [ ] Enable database backups
- [ ] Set up monitoring and alerting
- [ ] Use secrets management (AWS Secrets Manager, etc.)
- [ ] Regular security updates
- [ ] Set up rate limiting
- [ ] Configure CORS properly

---

## Need Help?

- Review the [Architecture Documentation](./ARCHITECTURE.md)
- Check [Quick Start Guide](./QUICK_START.md)
- For specific platform help, refer to their documentation


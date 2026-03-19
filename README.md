# Node.js Microservices Architecture 🚀

A production-ready, scalable, and modular Node.js microservices boilerplate built with Express.

## 📁 Structure

- **api-gateway**: Entry point. Handles routing, rate limiting, and main authentication.
- **services/auth-service**: Manages user authentication, JWT, and roles.
- **services/user-service**: Handles user profiles and data.
- **services/order-service**: Manages product orders and logistics.
- **services/notification-service**: Async service for email/SMS notifications (RabbitMQ).
- **shared**: Common utilities, middleware, and configuration used across all services.
- **infra**: Infrastructure configuration (Docker, Nginx, etc.).

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- Docker & Docker Compose

### Fast Start (Docker)

To start the entire system including databases (Postgres, Redis, RabbitMQ):

```bash
docker-compose up --build
```

### Local Development

1. Install root dependencies:
   ```bash
   npm install
   ```

2. Start a specific service:
   ```bash
   npm run dev -w @node-microservices/auth-service
   ```

## 🔥 Best Practices

- **Separation of Concerns**: Microservices are divided by domain.
- **Shared Package**: Uses npm workspaces for a shared utility package.
- **Scalability**: Designed to be deployed with Docker/Kubernetes.
- **Security**: Rate limiting, Helmet, and Gateway-level authentication.
- **Visibility**: Centralized logging with Winston.

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express
- **Database**: PostgreSQL (Prisma ORM)
- **Caching**: Redis
- **Message Broker**: RabbitMQ
- **Orchestration**: Docker Compose

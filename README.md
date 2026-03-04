# E-commerce Demo for atonis_diagramai

This project demonstrates a microservices-based e-commerce architecture with 8 services, each using different technologies and databases. It is designed for use as a demo with atonis_diagramai.

## Services Overview

1. **user-service** (Python/Flask + PostgreSQL)
2. **product-service** (Node.js/Express + MongoDB)
3. **order-service** (Java/Spring Boot + MySQL)
4. **payment-service** (Go + Redis)
5. **inventory-service** (Python/FastAPI + SQLite)
6. **notification-service** (Node.js/NestJS + RabbitMQ)
7. **analytics-service** (Python/FastAPI + ClickHouse)
8. **frontend-app** (React)

## Architecture

- Each service is isolated in its own folder with minimal boilerplate.
- Services communicate via REST APIs or message queues.
- Multiple databases and technologies are used to showcase diversity.

## Getting Started

Each service contains its own README with setup and run instructions. You can run services independently or together using Docker Compose (to be added).

## Folder Structure

- user-service/
- product-service/
- order-service/
- payment-service/
- inventory-service/
- notification-service/
- analytics-service/
- frontend-app/

---

For more details, see each service's README.

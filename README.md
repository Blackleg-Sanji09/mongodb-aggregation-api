# MongoDB Aggregation API

A backend analytics API built with Node.js, Express, and MongoDB to demonstrate MongoDB Aggregation Pipeline concepts in a practical way.

This project processes sales data and exposes multiple analytics endpoints that perform aggregation directly inside MongoDB instead of processing large datasets in application memory.

## Features

* Create and store sales records
* MongoDB Aggregation Pipeline implementation
* Revenue analytics by category
* Order analytics
* Dashboard reporting endpoint
* Modular pipeline architecture
* Dockerized MongoDB setup
* Environment variable configuration with `.env`

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* Docker
* MongoDB Compass

## Project Structure

```plaintext
sales-analytics/

controllers/
models/
pipelines/
routes/

server.js
docker-compose.yml
.env
```

## Aggregation Concepts Covered

This project demonstrates:

* `$group`
* `$match`
* `$project`
* `$sort`
* Revenue calculation using `$multiply`
* Modular aggregation pipelines

## API Endpoints

### Create Sale

```http
POST /api/sales
```

Example:

```json
{
  "product": "Laptop",
  "category": "Electronics",
  "quantity": 2,
  "price": 50000
}
```

---

### Analytics

```http
GET /api/analytics
```

Returns grouped and filtered analytics.

---

### Revenue Report

```http
GET /api/analytics/revenue
```

Returns revenue aggregated by category.

---

### Orders Report

```http
GET /api/analytics/orders
```

Returns total order count per category.

---

### Dashboard

```http
GET /api/analytics/dashboard
```

Returns combined reporting data.

## Run Locally

Install dependencies:

```bash
npm install
```

Start MongoDB:

```bash
docker compose up -d
```

Start server:

```bash
npm run dev
```

## Environment Variables

Create `.env`

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/sales
```

## Why Aggregation Pipeline?

Aggregation allows processing data directly inside MongoDB, reducing memory usage and network overhead while producing analytics-ready responses.

## Future Improvements

* Dynamic filters
* Pagination
* `$lookup`
* Authentication
* Dashboard UI
* TypeScript migration
* Unit tests

## Learning Goals

This project was created to understand:

* Aggregation pipeline stages
* Backend API architecture
* Data transformation patterns
* Reporting and analytics APIs

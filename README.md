## Inventory Management System API (Node.js, Express, TypeScript, MongoDB)

### Prerequisites
- Node.js 18+

### Setup
1. Install dependencies:
```bash
npm install
```
2. Create a `.env` file (optional):
```bash
PORT=3000
MONGODB_URI=mongodb://localhost:27017/inventory
```
3. Run dev server:
```bash
npm run dev
```

### API Endpoints
- POST `/api/products` – create product
- GET `/api/products` – list products
- GET `/api/products/low-stock` – list products below threshold
- GET `/api/products/:id` – get product
- PATCH `/api/products/:id` – update product (stock cannot go below 0)
- DELETE `/api/products/:id` – delete product
- POST `/api/products/:id/increase` – increase stock `{ amount }`
- POST `/api/products/:id/decrease` – decrease stock `{ amount }`, 400 if insufficient

### Tests
Run tests:
```bash
npm test
```



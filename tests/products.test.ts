import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import app from '../src/app';
import { connectToDatabase, disconnectDatabase } from '../src/db/mongoose';

let mongoServer: MongoMemoryServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await connectToDatabase(uri);
});

afterAll(async () => {
  await disconnectDatabase();
  await mongoServer.stop();
});

afterEach(async () => {
  const db = mongoose.connection.db;
  if (!db) return;
  const collections = await db.collections();
  for (const collection of collections) {
    await collection.deleteMany({});
  }
});

describe('Products API', () => {
  it('creates a product', async () => {
    const res = await request(app)
      .post('/api/products')
      .send({ name: 'Widget', description: 'A test', stockQuantity: 5, lowStockThreshold: 2 })
      .expect(201);
    expect(res.body.name).toBe('Widget');
    expect(res.body.stockQuantity).toBe(5);
  });

  it('increases stock', async () => {
    const { body: product } = await request(app)
      .post('/api/products')
      .send({ name: 'Widget', stockQuantity: 5 })
      .expect(201);

    const inc = await request(app)
      .post(`/api/products/${product._id}/increase`)
      .send({ amount: 3 })
      .expect(200);

    expect(inc.body.stockQuantity).toBe(8);
  });

  it('decreases stock and errors when insufficient', async () => {
    const { body: product } = await request(app)
      .post('/api/products')
      .send({ name: 'Widget', stockQuantity: 2 })
      .expect(201);

    const decOk = await request(app)
      .post(`/api/products/${product._id}/decrease`)
      .send({ amount: 1 })
      .expect(200);
    expect(decOk.body.stockQuantity).toBe(1);

    await request(app)
      .post(`/api/products/${product._id}/decrease`)
      .send({ amount: 2 })
      .expect(400);
  });

  it('lists low stock products', async () => {
    const p1 = await request(app)
      .post('/api/products')
      .send({ name: 'A', stockQuantity: 1, lowStockThreshold: 2 })
      .expect(201);
    const p2 = await request(app)
      .post('/api/products')
      .send({ name: 'B', stockQuantity: 5, lowStockThreshold: 2 })
      .expect(201);

    const res = await request(app).get('/api/products/low-stock').expect(200);
    const ids = res.body.map((p: any) => p._id);
    expect(ids).toContain(p1.body._id);
    expect(ids).not.toContain(p2.body._id);
  });
});



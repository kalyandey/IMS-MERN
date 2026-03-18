import { describe, it, expect } from 'vitest';
import request from 'supertest';
import express from 'express';
import { healthRouter } from '../routes/health';
import { loginRouter } from '../routes/login';
import { refreshRouter } from '../routes/refresh';

describe('Auth Service Endpoints', () => {
  it('should return health status', async () => {
    const app = express();
    app.use('/api/v1/health', healthRouter);
    const res = await request(app).get('/api/v1/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('should validate login input', async () => {
    const app = express();
    app.use('/api/v1/login', loginRouter);
    const res = await request(app).post('/api/v1/login').send({});
    expect(res.status).toBe(400);
  });

  it('should scaffold refresh endpoint', async () => {
    const app = express();
    app.use('/api/v1/refresh', refreshRouter);
    const res = await request(app).post('/api/v1/refresh').send({ token: 'dummy' });
    expect(res.status).toBe(200);
    expect(res.body.token).toBe('jwt-token-placeholder');
  });
});

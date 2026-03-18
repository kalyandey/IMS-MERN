import { describe, it, expect } from 'vitest';
import request from 'supertest';
import express from 'express';
import healthRouter from '../routes/health';

describe('Health endpoint', () => {
  it('should return status ok', async () => {
    const app = express();
    app.use('/api/v1/health', healthRouter);
    const res = await request(app).get('/api/v1/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

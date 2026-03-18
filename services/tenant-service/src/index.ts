import express from 'express';
import tenantRouter from './routes/tenant';
import healthRouter from './routes/health';

const app = express();
app.use(express.json());

app.use('/api/v1/tenants', tenantRouter);
app.use('/api/v1/health', healthRouter);

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
  console.log(`Tenant Service running on port ${PORT}`);
});

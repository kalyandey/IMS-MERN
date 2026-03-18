import express from 'express';
import morgan from 'morgan';
import { errorHandler } from './middlewares/errorHandler';
import { tenantContext } from './middlewares/tenantContext';
import { authMiddleware } from './middlewares/authMiddleware';
import healthRouter from './routes/health';

const app = express();

app.use(express.json());
app.use(morgan('dev'));
app.use(tenantContext); // Placeholder for tenant resolution
app.use(authMiddleware); // Placeholder for auth

app.use('/api/v1/health', healthRouter);

// Central error handler
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});

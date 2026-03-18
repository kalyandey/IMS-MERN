import express from 'express';
import { healthRouter } from './routes/health';
import { loginRouter } from './routes/login';
import { refreshRouter } from './routes/refresh';
import { errorHandler } from './middlewares/errorHandler';

const app = express();
app.use(express.json());

app.use('/api/v1/health', healthRouter);
app.use('/api/v1/login', loginRouter);
app.use('/api/v1/refresh', refreshRouter);

app.use(errorHandler);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Auth Service running on port ${PORT}`);
});

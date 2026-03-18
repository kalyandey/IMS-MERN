import express from 'express';
import userRouter from './routes/user';
import healthRouter from './routes/health';

const app = express();
app.use(express.json());

app.use('/api/v1/users', userRouter);
app.use('/api/v1/health', healthRouter);

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => {
  console.log(`User Service running on port ${PORT}`);
});

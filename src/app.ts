import './env.js';
import express from 'express';
import type { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import globalLimiter from './middleware/rateLimiter.js';
import errorHandler from './middleware/errorHandler.js';
import importRouter from './routes/importRoute.js';
import exportRouter from './routes/exportRoute.js';
import sourcingRouter from './routes/sourcingRoute.js';
import inspectionRouter from './routes/inspectionRoute.js';
import businessTripRouter from './routes/businessTrip.js';
import contactRouter from './routes/contactRoute.js';
const app: Application = express();

app.set('trust proxy', 1);
app.use(globalLimiter);

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      imgSrc: ["'self'", "https://res.cloudinary.com"],
    }
  }
}));
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use('/api/test-error', () => { throw new Error('test Error') })
app.use('/api/import', importRouter);
app.use('/api/export', exportRouter);
app.use('/api/sourcing', sourcingRouter);
app.use('/api/inspection', inspectionRouter);
app.use('/api/business-trip', businessTripRouter);
app.use('/api/contact-us', contactRouter);







app.get('/', (_req: Request, res: Response) => res.json({ code: 200, message: 'ok' }));
app.get('/api/health', (req: Request, res: Response) => res.json({ code: 200, message: 'ok' }));
app.use(errorHandler);
export default app;

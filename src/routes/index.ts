import { Router } from 'express';
import healthRoutes from './health.routes';
import emailRoutes from './email.routes';

const router = Router();

// Mount routes
router.use('/health', healthRoutes);
router.use('/api/email', emailRoutes);

export default router;

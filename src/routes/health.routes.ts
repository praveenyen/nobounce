import { Router, Request, Response } from 'express';

const router = Router();

// Health check endpoints
router.get('/', (req: Request, res: Response) => {
  res.status(200).json({ status: 'ok', message: 'Server is running' });
});

router.get('/ready', (req: Request, res: Response) => {
  res.status(200).json({ status: 'ready', message: 'Server is ready' });
});

export default router;

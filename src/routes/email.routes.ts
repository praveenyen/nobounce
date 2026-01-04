import { Router, Request, Response } from 'express';
import { validateEmail } from '../services/emailService';
import valkey from '../config/valkey';

const router = Router();

// Email validation endpoint
router.post('/validate', async (req: Request, res: Response) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  try {
    const validationResult = await validateEmail(email);
    res.json({
      success: true,
      email,
      ...validationResult
    });
  } catch (error) {
    console.error('Error validating email:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to validate email',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Clear cache endpoint
router.delete('/cache/clear', async (req: Request, res: Response) => {
  const { email, pattern } = req.body;

  try {
    if (email) {
      // Clear cache for specific email
      const cacheKey = `email:validation:${email}`;
      const result = await valkey.del(cacheKey);
      res.json({
        success: true,
        message: `Cache cleared for email: ${email}`,
        keysDeleted: result
      });
    } else if (pattern) {
      // Clear cache by pattern (e.g., "email:validation:*" or "email:validation:*@gmail.com")
      const keys = await valkey.keys(pattern);
      if (keys.length > 0) {
        const result = await valkey.del(...keys);
        res.json({
          success: true,
          message: `Cache cleared for pattern: ${pattern}`,
          keysDeleted: result,
          keys: keys
        });
      } else {
        res.json({
          success: true,
          message: `No keys found for pattern: ${pattern}`,
          keysDeleted: 0
        });
      }
    } else {
      // Clear all email validation cache
      const keys = await valkey.keys('email:validation:*');
      if (keys.length > 0) {
        const result = await valkey.del(...keys);
        res.json({
          success: true,
          message: 'All email validation cache cleared',
          keysDeleted: result,
          keys: keys
        });
      } else {
        res.json({
          success: true,
          message: 'No email validation cache found',
          keysDeleted: 0
        });
      }
    }
  } catch (error) {
    console.error('Error clearing cache:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to clear cache',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

export default router;

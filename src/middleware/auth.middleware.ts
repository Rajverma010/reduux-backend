import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt.util';
import redisClient from '../config/redis.config';

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer '))
    return res.status(401).json({ message: 'Unauthorized' });

  const token = authHeader.split(' ')[1];
  try {
    const isBlacklisted = await redisClient.get(token);
    if (isBlacklisted) return res.status(401).json({ message: 'Token Expired or Invalid' });

    const decoded = verifyToken(token) as { userId: string };
    (req as any).userId = decoded.userId;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid Token' });
  }
};

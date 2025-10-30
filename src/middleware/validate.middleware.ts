import { AnyObjectSchema } from 'yup';
import { Request, Response, NextFunction } from 'express';

export const validate =
  (schema: AnyObjectSchema) => async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.validate({ body: req.body });
      next();
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };

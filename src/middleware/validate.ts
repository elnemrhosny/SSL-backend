import { validationResult } from 'express-validator';
import type {Request , Response , NextFunction} from 'express'

export default function validate (req : Request, res : Response, next : NextFunction)  {
  const errors = validationResult(req);
  console.log(errors.array().map(err => err.msg).join(', '))
  if (!errors.isEmpty()) {
    return res.status(422).json({code : 422 ,  message : errors.array().map(err => err.msg).join(', ') });
  }
  next();
};

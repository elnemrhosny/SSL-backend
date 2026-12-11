import type { ErrorRequestHandler } from "express";

const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  console.log('Error Handler Reached');
  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({
      code: 409,
      message: 'This item already exists.',
    });
  }
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    code: status,
    message: err.message || 'Internal Server Error',
  });
};

export default errorHandler;

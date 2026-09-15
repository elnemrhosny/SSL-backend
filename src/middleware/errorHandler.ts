import type { ErrorRequestHandler} from "express";

const errorHandler : ErrorRequestHandler = (err, req, res, next) => {
  console.log('Error Handler Reached');
  if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        code : 409 ,
        message: 'This item already exists.',
      });
    }
  console.error(err);
  res.status(err.status || 500).json({code : 500 , messgae : err.message || 'Internal Server Error'});
};

export default errorHandler;

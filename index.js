
import express from 'express';
import dotenv from 'dotenv';
import morgan from 'morgan';
import { router } from './routes/user.routes.js';
import { AppError, globalErrorHandler } from './utils/appError.js';

dotenv.config({path: './config.env'});

const app = express();

app.use(express.json());

app.use(morgan('combined'));

app.use('/api/users', router);

app.use((req, res, next) =>{

    const error = new AppError(`No se pudo acceder a ${req.originalUrl} en el servidor`, 404);
    next(error);

});


app.use(globalErrorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () =>{

    console.log(`El servidor esta corriendo en el puerto ${PORT}`);

})
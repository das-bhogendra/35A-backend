import express, { Application, Request, Response } from 'express';
import bodyParser from 'body-parser';
import bookRoutes from './routes/book.routes'; // <-- make sure this file exists
import userRoutes from './routes/user.routes';

const app: Application = express();
const PORT: number = 3000;

app.use(bodyParser.json());

// Routes
app.use('/api/books', bookRoutes);
app.use('/api/users',userRoutes);

// Server Listen
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

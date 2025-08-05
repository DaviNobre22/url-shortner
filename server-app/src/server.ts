import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors';
import connectDb from './config/dbConfig';
import shortUrl from './routes/shorUrl';

connectDb();
const port = process.env.PORT || 5001;


const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
}));

app.use("/api/", shortUrl);

app.get('/', (req, res) => {
  res.send('Server is running');
});


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
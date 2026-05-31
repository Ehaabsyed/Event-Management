import express from 'express'
import ConnectDB from './src/db/database.js'
import dotenv from 'dotenv';
import userRoute from './src/routes/user.route.js'
import cors from 'cors';
dotenv.config();
const app = express()

app.get('/', (req, res) => {
  res.send('Hello World!')
})

ConnectDB();

app.use(cors({
  origin: [
    "http://localhost:5173", 
    "http://localhost:5174"
  ],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));


app.use(express.json());
app.use(express.urlencoded({ extended: true }))

app.use('/api/user',userRoute)

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})

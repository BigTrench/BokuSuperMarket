const express = require('express');
const app = express();

const dotenv = require('dotenv');
const connectDB = require('./Config/databaseConfig');
const productRoutes = require('./Routes/ProductRoute');

dotenv.config(); // Load environment variables from .env file
connectDB(); // Connect to MongoDB

app.use(express.json()); // Middleware to parse JSON request bodies

app.use('/api/products', productRoutes); // Use the product routes


app.listen(process.env.port, () => {
    console.log(`Server is running on port ${process.env.port}`);
});
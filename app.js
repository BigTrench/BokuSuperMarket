const express = require('express');
const app = express();

const dotenv = require('dotenv');

const productRoutes = require('./Routes/ProductRoute');
const userRoutes = require('./Routes/UserRoute');

dotenv.config(); // Load environment variables from .env file

const connectDB = require('./Config/databaseConfig'); // Import the database connection function
connectDB(); // Connect to MongoDB

app.use(express.json()); // Middleware to parse JSON request bodies


app.use('/api/products', productRoutes); // Use the product routes
app.use('/api/users', userRoutes); // Use the user routes


app.listen(process.env.port, () => {
    console.log(`Server is running on port ${process.env.port}`);
});
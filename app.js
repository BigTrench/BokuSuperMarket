
const express = require('express');
const dns = require('dns');


dns.setDefaultResultOrder('ipv4first'); // Set the default result order to IPv4 first
const app = express();

const dotenv = require('dotenv');
dotenv.config(); // Load environment variables from .env file


app.use(express.json()); //middleware to parse JSON request bodies

const productRoute = require('./Routes/ProductRoute');
const userRoute = require('./Routes/UserRoute');


app.use('/products', productRoute); //use the product route for all requests starting with /products
app.use('/users', userRoute); //use the user route for all requests starting with /users



const connectDB = require('./Config/databaseConfig');
connectDB(); // Connect to MongoDB

const PORT = process.env.PORT || 8000; // Use the port from environment variables or default to 8000

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
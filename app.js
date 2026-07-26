require('dotenv').config();

const express = require('express');
const connectDB = require('./src/config/db');
const expenseRoutes = require('./src/routes/expenseRoutes');

connectDB();

const app = express();
app.use(express.json());
const port = process.env.PORT || 3000;

app.use('/api/expense', expenseRoutes);


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})
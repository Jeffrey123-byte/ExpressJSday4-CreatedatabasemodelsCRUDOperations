const express = require('express');
const { pool } = require('./config/db');

const app = express();

const sequelize = require('./config/db');
const productRoutes = require('./routes/product');

app.use(express.json());
app.use('/products', productRoutes);

sequelize.sync().then(()=>{
    console.log("Database is in sync");

    app.listen(process.env.PORT || 3000, () => {
        console.log(`Server is running on port ${process.env.PORT || 3000}`);
    });
})
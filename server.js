import express from 'express';
import connectDatabase from './config/database.js';
import dotenv from 'dotenv';
import itemRoutes from './routes/itemRoutes.js'
import userRoutes from './routes/userRoutes.js'

dotenv.config();

const app = express();

app.use(express.json());

// connect to db
connectDatabase();

// products routes
app.use('/cart', itemRoutes);

// user routes
app.use('/api', userRoutes);

app.get('/', async (req, res) => {
    try {
        const db = await connectDatabase();

        const [rows] = await db.execute('SELECT * FROM products;')
        res.json({ products: rows });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
})

app.listen(4000, () => {
    console.log('Server running on port 4000')
});


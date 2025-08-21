import connectDatabase from "../config/database.js";


// creating products
export const createProducts = async (req, res) => {
    try {
        const db = await connectDatabase();
        const { title, description, price, image_url, stock } = req.body;

        if (!title || !description || !price) {
            return res.status(400).json({ error: 'Please provide all required fields' });
        }

        await db.execute(
            'INSERT INTO products (title, description, price, image_url, stock) VALUES (?, ?, ?, ?, ?)',
            [title, description, price, image_url, stock]
        );

        res.status(201).json({ message: 'Product created successfully' });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            res.status(409).json({ error: 'Product with this title already exists' });
        } else {
            res.status(500).json({ error: error.message });
        }
    }
};

// updating products
export const updateProducts = async (req, res) => {
    try {
        const db = await connectDatabase();
        const { title, description, price, image_url, stock } = req.body;
        const { id } = req.params;

        if (!id || !title || !description || !price) {
            return res.status(400).json({ error: 'Please provide all required fields' });
        }

        await db.execute(
            'UPDATE products SET title = ?, description = ?, price = ?, image_url = ?, stock = ? WHERE id = ?',
            [title, description, price, image_url, stock, id]
        );

        res.status(200).json({ message: 'Product updated successfully' });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            res.status(409).json({ error: 'Product with this title already exists' });
        } else {
            res.status(500).json({ error: error.message });
        }
    }
};

// delete product
export const deleteProducts = async (req, res) => {
    try {
        const db = await connectDatabase();
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({ error: 'Please provide a product ID' });
        }

        await db.execute('DELETE FROM products WHERE id = ?', [id]);

        res.status(200).json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

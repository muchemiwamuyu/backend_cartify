import connectDatabase from "../config/database.js";
import bcrypt from 'bcrypt';

export const createUser = async (req, res) => {
    try {
        const { name, email, password, isSeller } = req.body;

        // Validate user input
        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Connect to the database
        const db = await connectDatabase();

        const salt = 16;
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create a new user
        const newUser = await db.execute('INSERT INTO users (name, email, password, isSeller) VALUES (?, ?, ?, ?)', [name, email, hashedPassword, isSeller]);

        return res.status(201).json({ message: "User created successfully", userId: newUser.insertId });

    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ message: "Email or name already in use" });
        }
        return res.status(500).json({ error: error.message });
    }
}

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate user input
        if (!email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Connect to the database
        const db = await connectDatabase();

        const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);

        if (rows.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        const user = rows[0]; // actual user object

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        return res.status(200).json({ message: "Login successful", userId: user.id });


    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};
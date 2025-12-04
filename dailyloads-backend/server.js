require('dotenv').config();  // Load environment variables

const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

// Test the database connection
db.connect(err => {
    if (err) {
        console.error("Database connection failed: " + err.stack);
        process.exit(1); // Exit if there's a database connection error
    }
    console.log("Connected to database.");
});

app.post("/api/signup", async (req, res) => {
    try {
        const { email, username, password, phonenumber } = req.body;

        // Validate inputs here (e.g., email format, password strength)

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = "INSERT INTO users (email, username, password, phonenumber) VALUES (?, ?, ?, ?)";
        const values = [email, username, hashedPassword, phonenumber];

        db.query(sql, values, (err, result) => {
            if (err) {
                console.error("Error inserting data: " + err.message);
                res.status(500).json({ error: "Error inserting values" });
            } else {
                res.status(201).json({ message: "User registered successfully" });
            }
        });
    } catch (error) {
        console.error("Error during signup: " + error.message);
        res.status(500).json({ error: "Error during signup" });
    }
});

app.post("/api/signin", async (req, res) => {
    const { username, password } = req.body;
    
    console.log("Sign In Request - Username:", username); // Log incoming username

    const sql = "SELECT * FROM users WHERE username = ?";
    db.query(sql, [username], async (err, results) => {
        if (err) {
            console.error("Database query error: ", err);
            return res.status(500).json({ error: 'Server error' });
        }

        if (results.length > 0) {
            const user = results[0];
            console.log("Retrieved User - Password Hash:", user.password); // Log retrieved hashed password

            try {
                // Compare password with hash
                const match = await bcrypt.compare(password, user.password);

                if (match) {
                    res.status(200).json({ message: "Sign In Successful" });
                } else {
                    console.log("Password mismatch for user:", username); // Log password mismatch
                    res.status(401).json({ error: 'Invalid credentials' });
                }
            } catch (compareErr) {
                console.error("Error comparing passwords:", compareErr);
                res.status(500).json({ error: 'Error during password comparison' });
            }
        } else {
            console.log("User not found:", username); // Log if user is not found
            res.status(401).json({ error: 'Invalid credentials' });
        }
    });
});


app.listen(3001, () => {
    console.log("Server started on port 3001");
});

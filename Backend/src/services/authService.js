const pool = require("../config/db");
const bcrypt = require("bcrypt");
const generateToken = require("../utils/generateToken");

const registerUser = async (name, email, password) => {
    // Check if user already exists
    const existingUser = await pool.query(
        "SELECT * FROM users WHERE email = $1",
        [email]
    );

    if (existingUser.rows.length > 0) {
        throw new Error("User already exists");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    const result = await pool.query(
        `INSERT INTO users(name, email, password)
         VALUES($1, $2, $3)
         RETURNING id, name, email`,
        [name, email, hashedPassword]
    );

    const user = result.rows[0];

    return {
        ...user,
        token: generateToken(user.id),
    };
};
const loginUser = async (email, password) => {

    const result = await pool.query(
        "SELECT * FROM users WHERE email=$1",
        [email]
    );

    if (result.rows.length === 0) {
        throw new Error("Invalid email or password");
    }

    const user = result.rows[0];

    const isMatch = await bcrypt.compare(
        password,
        user.password
    );

    if (!isMatch) {
        throw new Error("Invalid email or password");
    }

    return {
        id: user.id,
        name: user.name,
        email: user.email,
        token: generateToken(user.id),
    };
};

module.exports = {
    registerUser,
    loginUser,
};
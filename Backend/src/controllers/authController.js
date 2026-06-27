const { registerUser,loginUser } = require("../services/authService");

const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required",
            });
        }

        const user = await registerUser(name, email, password);

        res.status(201).json(user);

    } catch (error) {

        res.status(400).json({
            message: error.message,
        });

    }
};
const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required",
            });
        }

        const user = await loginUser(email, password);

        res.status(200).json(user);

    } catch (error) {

        res.status(401).json({
            message: error.message,
        });

    }


};
const getMe = async (req, res) => {

    res.status(200).json(req.user);

};

module.exports = {
    register,
    login,
    getMe
};
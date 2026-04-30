const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


exports.register = async (req, res, next) => {
    try {
        const { name, email, password } = req.body

        if (!email || !password) {
            res.status(400);
            return next(new Error("All fields are required"));
        }

        if (password.length < 6) {
            res.status(400);
            return next(new Error("Password must be 6+ chars"));
        }

        const userExists = await User.findOne({ email });
        if (userExists) { 
            res.status(400);
            return next(new Error("User already Exists"));
        }


        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await User.create({
            name, email, password: hashedPassword
        })

        // Exclude password from the response
        const userResponse = user.toObject();
        delete userResponse.password;

        res.status(201).json(userResponse)

    } catch (error) {
        next(error);
    }
}

exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!email || !password) {
            res.status(400);
            return next(new Error("All fields required"));
        }
        
        if (!user) {
            res.status(400);
            return next(new Error("Invalid credentials"));
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            res.status(400);
            return next(new Error("Invalid credentials"));
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET || "secretkey",
            { expiresIn: "1d" }
        );

        res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
    } catch (err) {
        next(err);
    }
};

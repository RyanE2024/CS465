const mongoose = require('mongoose');
const passport = require('passport');

const User = mongoose.model('users');

// Register a new user
const register = async (req, res) => {
    if (!req.body.name || !req.body.email || !req.body.password) {
        return res
            .status(400)
            .json({ "message": "All fields required" });
    }

    try {
        const user = new User();

        user.name = req.body.name;
        user.email = req.body.email;
        user.setPassword(req.body.password);

        await user.save();

        const token = user.generateJWT();

        res
            .status(200)
            .json({ token });

    } catch (err) {
        res
            .status(400)
            .json(err);
    }
};

// Login existing user
const login = (req, res) => {
    // Validate message to ensure email and password are present
    if (!req.body.email || !req.body.password) {
        return res
            .status(400)
            .json({ "message": "All fields required" });
    }

    // Delegate authentication to passport module
    passport.authenticate('local', (err, user, info) => {
        if (err) {
            return res
                .status(404)
                .json(err);
        }

        if (user) {
            // Authentication succeeded - generate JWT
            const token = user.generateJWT();

            res
                .status(200)
                .json({ token });
        } else {
            // Authentication failed
            res
                .status(401)
                .json(info);
        }
    })(req, res);
};

module.exports = {
    register,
    login
};
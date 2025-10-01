const User = require('../models/User.js')

exports.createUser = async (req, res, next) => {
    try {
        const user = await User.create(req.body)
        res.status(201).json({ success: true, data: user})
    } catch (error) {
        // console.log("Error", error.message);
        // res.status(500).json({error: 'Internal server error'})
        next(error)
    }
}


exports.getUsers = async (req, res, next) => {
    try {
        const users = await User.find()
        res.status(200).json({ success: true, count: users.length, data: users})
    } catch (error) {
        // console.log("Error: ", error.message);
        // res.status(500).json({error: 'Internal server error'})
        next(error)
    }
}
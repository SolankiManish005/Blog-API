const express = require('express')
const { validate, schemas } = require('../middlewares/validation')
const { createUser, getUsers } = require('../controllers/userController')
const router = express.Router()


router.route('/')
    .post(validate(schemas.userSchema), createUser)
    .get(getUsers)


module.exports = router
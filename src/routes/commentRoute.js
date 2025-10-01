const express = require('express')
const { validate, schemas } = require('../middlewares/validation')
const { updateComment, deleteComment } = require('../controllers/commentController')
const router = express.Router()


router.route('/:id')
    .patch(validate(schemas.patchCommentSchema), updateComment)
    .delete(deleteComment)


module.exports = router

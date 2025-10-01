const express = require('express')
const { getPosts, createPost, getPost, updatePost, deletePost } = require('../controllers/postController.js')
const { validate, schemas } = require('../middlewares/validation.js');
const { addComment, getComments } = require('../controllers/commentController.js');
const router = express.Router()


router.route('/')
    .get(getPosts)
    .post(validate(schemas.postSchema), createPost);


router.route('/:id')
    .get(getPost)
    .patch(validate(schemas.patchPostSchema), updatePost)
    .delete(deletePost)


router.route('/:postId/comments')
    .post(validate(schemas.commentSchema), addComment)
    .get(getComments)

module.exports = router
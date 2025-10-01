const Comment = require('../models/Comment.js')
const Post = require('../models/Post.js')
const User = require('../models/User.js')
const ErrorReponse = require('../utils/errorResponse.js')


exports.addComment = async (req, res, next) => {
    try {
        const {content, userId} = req.body
        const {postId} = req.params

        const post = await Post.findById(postId)
        if (!post) {
            return next(new ErrorReponse(`Post not found with id of ${postId}`, 404, 'NOT_FOUND'))
        }

        const user = await User.findById(userId)
        if (!user) {
            return next(new ErrorReponse(`User not found with id of ${userId}`, 404, 'NOT_FOUND'))
        }

        const comment = await Comment.create({
            content,
            userId,
            postId
        })

        res.status(201).json({success: true, data: comment})
    } catch (error) {
        next(error)
    }
}

exports.getComments = async (req, res, next) => {
    try {
        const {postId} = req.params

        const post = await Post.findById(postId)
        if (!post) {
            return next(new ErrorReponse(`Post not found with id of ${postId}`, 404, 'NOT_FOUND'))
        }

        const commets = await Comment.find({postId}).populate('userId', 'name email')

        res.status(200).json({success: true, count: commets.length, data: commets})
    } catch (error) {
        next(error)
    }
}


exports.updateComment = async (req, res, next) => {
    try {
        const {content, userId} = req.body

        let commet = await Comment.findById(req.params.id)

        if (!commet) {
            return next(new ErrorReponse(`Comment not found with id of ${req.params.id}`, 404, 'NOT_FOUND'))
        }

        if (commet.userId.toString() !== userId) {
            return next(new ErrorReponse('You caannot edit this comment', 403, 'FORBIDDEN'))
        }

        commet = await Comment.findByIdAndUpdate(req.params.id, {content}, {
            new: true,
            runValidators: true
        })

        res.status(200).json({success: true, data: commet})
    } catch (error) {
        next(error)
    }
}


exports.deleteComment = async (req, res, next) => {
    try {
        const {userId} = req.body

        const comment = await Comment.findById(req.params.id)

        if (!comment) {
            return next(new ErrorReponse(`Comment not found with id of ${req.params.id}`, 404, 'NOT_FOUND'))
        }

        if (comment.userId.toString() !== userId) {
            return next(new ErrorReponse('You cannot delete this comment', 403, 'FORBIDDEN'))
        }

        await comment.deleteOne()

        res.status(200).json({success: true, data: {}})
    } catch (error) {
        next(error)
    }
}
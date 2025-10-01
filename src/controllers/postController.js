const Post = require('../models/Post.js')
const User = require('../models/User.js')
const ErrorResponse = require('../utils/errorResponse.js')

const checkUserExistence = async (userId, next) => {
    const user = await User.findById(userId);
    if (!user) {
        next(new ErrorResponse(`User not found with id of ${userId}`, 404, 'NOT_FOUND'))
        return false
    }
    return true
}

exports.createPost = async (req, res, next) => {
    try {
        if(!(await checkUserExistence(req.body.userId, next))) return

        const post = await Post.create(req.body)
        res.status(201).json({success: true, data: post})
    } catch (error) {
        next(error)
    }
}


exports.getPosts = async (req, res, next) => {
    try {
        let query = {};

        if (req.query.userId) {
            query.userId = req.query.userId
        }

        const page = parseInt(req.query.page) || 1
        const limit = parseInt(req.query.limit) || 10
        const skip = (page - 1) * 10

        const posts = await Post.find(query).skip(skip).limit(limit).populate('userId', 'name email')
        const total = await Post.countDocuments(query)

        res.status(200).json({ success: true, count: posts.length, total, page, limit, data: posts})
    } catch (error) {
        next(error)
    }
}

exports.getPost = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id)
            .populate({
                path: 'comments',
                select: 'content userId createdAt',
                populate: { path: 'userId', select: 'name'}
            })
        
        if (!post) {
            return next(new ErrorResponse(`Post not found with id of ${req.params.id}`, 404, 'NOT_FOUND'))
        }

        const Comment = require('../models/Comment.js')
        const comments = await Comment.find({ postId: req.params.id}).populate('userId', 'name email')

        res.status(200).json({ success: true, data: {...post.toObject(), comments}})
    } catch (error) {
        next(error)
    }
}


exports.updatePost = async (req, res, next) => {
    try {
        const {userId, ...updateFields} = req.body

        let post = await Post.findByIdAndUpdate(req.params.id);

        if (!post) {
            return next(new ErrorResponse(`Post not found with id of ${req.params.id}`, 404, 'NOT_FOUND'))
        }

        if (post.userId.toString() !== userId) {
             return next(new ErrorResponse('You cannot edit this post', 403, 'FORBIDDEN'))
        }

        post = await Post.findByIdAndUpdate(req.params.id, updateFields, {
            new: true,
            runValidators: true
        })

        res.status(200).json({success: true, data: post})
    } catch (error) {
        next(error)
    }
}


exports.deletePost = async (req, res ,next) => {
    try {
        const { userId } = req.body

        const post = await Post.findById(req.params.id)

        if (!post) {
            return next(new ErrorResponse(`Post not found with id of ${req.params.id}`, 404, 'NOT_FOUND'))
        }

        if (post.userId.toString() !== userId) {
            return next(new ErrorResponse('You cannot delete this post', 403, 'FORBIDDEN'))
        }

        await post.deleteOne()

        res.status(200).json({success: true, data: {}})
    } catch (error) {
        next(error)
    }
}
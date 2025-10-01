const joi = require('joi')
const ErrorResponse = require('../utils/errorResponse.js')

const validate = (schema) => (req, res, next) => {
    const {error} = schema.validate(req.body, {abortEarly: false, allowUnknown: true})

    if (error) {
        const message = error.details.map(i => i.message.replace(/"g/, '')).join(', ')
        return next(new ErrorResponse(`Validation failed: ${message}`, 400))
    }
    next()
}

const userSchema = joi.object({
    name: joi.string().trim().min(2).required(),
    email: joi.string().email().required().messages({
        'string.email': 'Email must be a valid email address',
        'any.required': 'Email is required'
    })
}) 

const postSchema = joi.object({
    title: joi.string().trim().max(100).required(),
    content: joi.string().required(),
    userId: joi.string().required()
})

const patchPostSchema = joi.object({
    title: joi.string().trim().max(100).optional(),
    content: joi.string().optional(),
    userId: joi.string().required()
}).min(2)

const commentSchema = joi.object({
    content: joi.string().min(1).required().messages({
        'string.empty': 'Comment content cannot be empty',
        'any.required': 'Comment content is required'
    }),
    userId: joi.string().required()
})

const patchCommentSchema = joi.object({
    content: joi.string().min(1).required().messages({
        'string.empty': 'Comment content cannot be empty',
        'any.required': 'Comment content is required'
    }),
    userId: joi.string().required()
})


module.exports = {
    validate,
    schemas: {
        userSchema,
        postSchema,
        patchPostSchema,
        commentSchema,
        patchCommentSchema
    }
}
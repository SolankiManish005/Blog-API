const ErrorResponse = require('../utils/errorResponse.js')

const errorHandler = (err, req, res, next) => {
    let error = {...err}

    error.message = err.message

    console.log(err.stack.red);

    if (err.name === 'CastError') {
        const message = `Resource not found with id of ${err.value}`
        error = new ErrorResponse(message, 404)
    }

    if (err.code === 11000) {
        const message = `Duplicate field value entered`
        error = new ErrorResponse(message, 400)
    }

    if (err.name === 'ValidationError') {
        const message = Object.values(err.errors).map(val => val.message)
        error = new ErrorResponse(message.join(', '), 400)
    }

    const customCode = error.errorCode || 'INTERNAL_SERVER_ERROR'
    const customMessage = error.message || 'Server Error'

    res.status(error.statusCode || 500).json({
        error: {
            code: customCode,
            message: customMessage
        }
    })
}

module.exports = errorHandler
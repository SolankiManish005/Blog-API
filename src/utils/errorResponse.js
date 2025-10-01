class ErrorResponse extends Error {
    constructor(message, statusCode, code = 'GENERIC_ERROR') {
        super(message)
        this.statusCode = statusCode
        this.errorCode = code
    }
}

module.exports = ErrorResponse
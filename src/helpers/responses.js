const successResponse = (data = {}, message) => {
    return {
        success: true,
        message,
        data,
    }
}

const errorResponse = (errors = {}, message="Something went wrong") => {
    return {
        success: false,
        message,
        errors,
    }
}

module.exports = {
    successResponse,
    errorResponse
}


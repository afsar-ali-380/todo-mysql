// asyncHandler is a HOF, take async controller functions as argument and return a function

const asyncHandler = (fn) => {
    return (req, res, next) => {                // this function replaces your controller
        Promise.resolve(fn(req, res, next))     // run your real async controller
            .catch(next)                        // if fails, catch any error, forward error to Express(global error handler)
    }
}

module.exports = asyncHandler;

// If your controller throws/rejects, .catch(next) forwards that error to Express’s error handling.


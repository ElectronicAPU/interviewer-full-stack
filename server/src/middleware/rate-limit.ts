import rateLimit from "express-rate-limit"

const shared = {
    standardHeaders: "draft-8", 
    legacyHeaders: false
} as const

export const apiLimiter = rateLimit({
    ...shared,
    windowMs: 15 * 60 * 1000,
    limit: 300,
    message: {ok: false, status: 429, error: "Too many requests, please try again later."},
})


export const authLimiter = rateLimit({
    ...shared,
    windowMs: 15 * 60 * 1000,
    limit: 10,
    skipSuccessfulRequests: true,
    message: {ok: false, status: 429, error: "Too many attempts, please try again later."},
})
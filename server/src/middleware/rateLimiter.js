const { rateLimit, ipKeyGenerator } = require("express-rate-limit");

const MINUTE = 60 * 1000;

const createLimiter = (options) =>
  rateLimit({
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
      success: false,
      message: "Too many requests. Please try again later.",
    },
    ...options,
  });

// Logged-in users are counted by user id. Check that this matches
// what your authMiddleware puts on req.
const userKey = (req) => {
  const id = req.user.id;
  return id ? String(id) : ipKeyGenerator(req.ip);
};

// 10 failed logins per 15 minutes; successful ones don't count
const loginLimiter = createLimiter({
  windowMs: 15 * MINUTE,
  limit: 10,
  skipSuccessfulRequests: true,
});

const signupLimiter = createLimiter({
  windowMs: 60 * MINUTE,
  limit: 5,
});

// GET /todo
const readLimiter = createLimiter({
  windowMs: 15 * MINUTE,
  limit: 300,
  keyGenerator: userKey,
});

// add, update and delete share this allowance
const writeLimiter = createLimiter({
  windowMs: 15 * MINUTE,
  limit: 100,
  keyGenerator: userKey,
});


module.exports = {
  loginLimiter,
  signupLimiter,
  readLimiter,
  writeLimiter,
};
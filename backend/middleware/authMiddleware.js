const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    let token = req.headers.authorization;

    if (!token) {
      res.status(401);
      return next(new Error("No token, authorization denied"));
    }

    if (token.startsWith("Bearer ")) {
      token = token.split(" ")[1];
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secretkey");
    req.user = decoded;

    next();
  } catch (err) {
    res.status(401);
    next(new Error("Token is not valid"));
  }
};


module.exports = authMiddleware;
const jwt = require("jsonwebtoken");
require("dotenv").config();

const auth = (req, res, next) => {
  try {
    // Find token
    const token =
      req.body.token ||
      req.header("Authorization").replace("Bearer ", "") ||
      req.cookies.token; // const {token} = req.body;
      
    // if token is missting
    if (!token) {
      res.status(400).json({
        success: false,
        message: "Token is missing",
        status: 400,
      });
    }

    // if token exist then verify first decode token in object form
    try {
      const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decodedToken; // we create a user object with decodeToken value in req object  iska matlab hum apne req and res ko dusre middleware me aise bhej sakte hai
    } catch (error) {
      return res.json({
        staus: 401,
        message: "Token is invalid",
      });
    }

    next();
  } catch (error) {
    console.error("Token verification error:", error);
    return res.status(500).json({
      message: "Something went wrong during token verification",
      error: `error in auth middleware => ${error}`,
    });
  }
};

// const isStudent = (req, res, next) => {
//   try {
//     if (req.user.accountType !== "Student") {
//       return res.status(401).json({
//         success: false,
//         status: 401,
//         message: "This route is for Students only",
//       });
//     }
//     next();
//   } catch (error) {
//     return res.status(500).json({
//       message: "User account type can't be verified. Please try again later",
//     });
//   }
// };

// const isInstructor = (req, res, next) => {
//   try {
//     if (req.user.accountType !== "Instructor") {
//       return res.status(401).json({
//         success: false,
//         status: 401,
//         message: "This route is for Instructors only",
//       });
//     }
//     next();
//   } catch (error) {
//     return res.status(500).json({
//       message: "User account type can't be verified. Please try again later",
//     });
//   }
// };

// const isAdmin = (req, res, next) => {
//   try {
//     if (req.user.accountType !== "Admin") {
//       return res.status(403).json({
//         success: false,
//         status: 403,
//         message: "This route is for Admins only",
//       });
//     }
//     next();
//   } catch (error) {
//     return res.status(500).json({
//       status: 500,
//       message: "User account type can't be verified. Please try again later",
//     });
//   }
// };

const authorize = (...roles) => {
  return (req, res, next) => {
    const userRole = req.user.accountType; // <-- fix here
    if (!roles.includes(userRole)) {
      return res.status(401).json({
        error: "User not authorized to access this route",
      });
    }
    next();
  };
};

const adminAuthorization = () => {
  return (req, res, next) => {
    if (req.user.email !== process.env.SITE_OWNER_EMAIL) {
      return res.status(500).json({
        message: "User not authorized to access this route",
        error: "User not authorized to access this route",
        success: false,
      });
    }
    next();
  };
};

module.exports = { auth, authorize, adminAuthorization };

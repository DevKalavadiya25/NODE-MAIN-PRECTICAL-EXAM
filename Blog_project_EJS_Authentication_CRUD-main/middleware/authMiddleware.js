const authUser = async (req, res,next) => {

    try {
        console.log("auth is running");

        if (req.cookies && req.cookies.userID) { // Added check for req.cookies existence
            console.log("cookies  : ", req.cookies);
            next();

        } else {
            // Log that authentication failed before redirecting
            console.log("Authentication failed: UserID cookie not found.");
            return res.redirect('/login');
        }

    } catch (err) {
        console.error("Auth Middleware Exception:", err.message);
        return res.status(400).json({
            message: "Unauthorised!",
            err: err.message
        });
    }
}

export default authUser; // Changed module.exports to export default
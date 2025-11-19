const blog_model = require("../model/blogsmodel");
const user_model = require("../model/usersmodel");

module.exports.new_blog_added = async (req, res) => {
    try {
        const userId = req.cookies.userID;
        const userName = await user_model.findById(userId);

        req.body.authorId = userId;
        req.body.authorName = userName.fullName;
        req.body.shortName = userName.shortName;

        // ---------- MULTER (local) IMAGE ----------
        if (req.file) {
            req.body.blogImage = "/uploads/" + req.file.filename;
            req.body.cloudinaryId = null; // no cloudinary
        }

        const new_blog = await blog_model.create(req.body);

        if (new_blog) return res.redirect("/home");
        else return res.redirect("/create");

    } catch (error) {
        console.log(error.message);
        return;
    }
};


module.exports.edited_Blog = async (req, res) => {
    try {
        const id = req.params.id;
        const oldData = await blog_model.findById(id);

        // ----------- IF NEW FILE ADDED -----------
        if (req.file) {
            req.body.blogImage = "/uploads/" + req.file.filename;
            req.body.cloudinaryId = null; // cloudinary removed
        }

        const updated = await blog_model.findByIdAndUpdate(id, req.body);

        if (updated) {
            return res.redirect('/user/dashboard');
        } else {
            console.log("cant updated !! !");
            return res.redirect('/user/dashboard');
        }

    } catch (error) {
        console.log(error.message);
        return;
    }
};

import blog_model from "../model/blogsmodel.js"; // Changed require() to import and added .js extension

// Use named exports for all functions (instead of module.exports.Name)
export const Home = async (req, res) => {
    try {
        const featuredBlogs = await blog_model.find({});
        console.log(featuredBlogs);

        res.render("home", { title: "Home", page: "home", featuredBlogs });
    } catch (e) {
        console.error("Home Controller Error:", e.message);
        return false
    }
}


export const Blogs = async (req, res) => {
    try {
        const blogs = await blog_model.find({});
        res.render("blogs", { title: "Blogs", page: "blogs", blogs });

    } catch (error) {
        console.error("Blogs Controller Error:", error.message);
        return
    }
}

export const Login = async (req, res) => {
    res.render("login");
}

export const logout = async (req, res) => {
    res.clearCookie('userID');
    res.redirect("/login");

}

export const New_blog = async (req, res) => {
    res.render("new-blog");
}

export const Register = async (req, res) => {
    res.render("register");
}

export const Singal_blog = async (req, res) => {
    try {
        const id = req.params.id

        const blogData = await blog_model.findById(id);
        res.render("singal-blog", { blogData });
    } catch (error) {
        console.error("Singal_blog Controller Error:", error.message);
    }
}
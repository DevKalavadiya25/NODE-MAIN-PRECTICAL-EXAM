import blogsModel from "../model/blogs.model.js";
import usersModel from "../model/usersmodel.js";

export const homePage = async (req, res) => {
  try {
    const featuredBlogs = await blogsModel.find().limit(4);

    res.render("home", {
      featuredBlogs
    });
  } catch (error) {
    console.log(error);
    res.send("Error loading home page");
  }
};

export const dashboard = async (req, res) => {
  try {
    const blogs = await blogsModel.find();
    const users = await usersModel.find();

    res.render("dashboard", {
      totalBlogs: blogs.length,
      totalUsers: users.length,
      blogs,
      users
    });
  } catch (err) {
    console.log(err);
    res.send("Dashboard Error");
  }
};

export const homePage = (req, res) => {
  // adjust view name to your project (e.g., "index" or "home")
  return res.render?.("index") ?? res.send("Home page");
};

export const registerPage = (req, res) => {
  return res.render?.("register") ?? res.send("Register page");
};

export const registerUser = async (req, res) => {
  try {
    // implement registration logic or placeholder
    // e.g., create user, then redirect to /login
    return res.redirect("/login");
  } catch (err) {
    console.error(err);
    return res.status(500).send("Internal Server Error");
  }
};

export const loginPage = (req, res) => {
  return res.render?.("login") ?? res.send("Login page");
};

export const loginUser = async (req, res) => {
  try {
    // implement login logic or placeholder
    return res.redirect("/dashboard");
  } catch (err) {
    console.error(err);
    return res.status(500).send("Internal Server Error");
  }
};

export const dashboard = (req, res) => {
  // ensure you protect this route with auth in real app
  return res.render?.("dashboard") ?? res.send("Dashboard");
};
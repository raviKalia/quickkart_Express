// Import required modules
import express from "express";
import path from "path";

// Get the current folder path when using ES modules
const __dirname = import.meta.dirname;

// Set up Express app and port
const app = express();
const port = process.env.PORT || "5050";

// Set up Pug as the template engine
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");

// Set up the public folder for CSS, images, and other static files
app.use(express.static(path.join(__dirname, "public")));

// Home page route
app.get("/", (request, response) => {
  response.render("index", { title: "Home" });
});

// About page route
app.get("/about", (request, response) => {
  response.render("about", { title: "About" });
});

// Start the server
app.listen(port, () => {
  console.log(`Listening on http://localhost:${port}`);
});

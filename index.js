const express = require("express");
const { v4: uuidv4 } = require("uuid");
const path = require("path");

const app = express();
const port = 8080;

// MIDDLEWARE
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// EJS CONFIGURATION
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// STATIC FILES
app.use(express.static(path.join(__dirname, "public")));

// IN-MEMORY DATABASE
let posts = [
  {
    id: uuidv4(),
    username: "Adesh Mahadik",
    content: "I Love Coding❤️✨",
  },
  {
    id: uuidv4(),
    username: "Ramya Krisna",
    content: "I Love College Bunking✨",
  },
  {
    id: uuidv4(),
    username: "Kaveri Kumari",
    content: "I Love Mahesh Babu",
  },
];

// HOME ROUTE
app.get("/", (req, res) => {
  res.redirect("/posts");
});

// READ ALL POSTS
app.get("/posts", (req, res) => {
  res.render("index.ejs", { posts });
});

// DISPLAY NEW POST FORM
app.get("/posts/new", (req, res) => {
  res.render("new.ejs");
});

// CREATE POST
app.post("/posts",(req,res)=>{
    let{username,content} = req.body;
    if (!username?.trim() || !content?.trim()) {
      return res.status(400).send("Username and content are required");
    }
    let id = uuidv4();
     posts.push({
       id,
       username: username.trim(),
       content: content.trim(),
     });
     res.redirect("/posts");
});

// // READ SINGLE POST

app.get("/posts/:id", (req, res) => {
  let { id } = req.params;

  let post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).send("Post Not Found");
  }

  res.render("show.ejs", { post });
});

// // DISPLAY EDIT FORM
app.get("/posts/:id/edit", (req, res) => {
  let { id } = req.params;

  let post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).send("Post Not Found");
  }

  res.render("edit.ejs", { post });
});

// // COMMON UPDATE LOGIC
function updatePost(req, res) {
  let { id } = req.params;
  let { content } = req.body;

  let post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).send("Post Not Found");
  }

  if (typeof content !== "string" || !content.trim()) {
    return res.status(400).send("Valid content is required");
  }

  post.content = content.trim();

  return res.redirect(`/posts/${id}`);
}

// // UPDATE THROUGH PATCH API
app.patch("/posts/:id", updatePost);

// // UPDATE THROUGH HTML FORM
app.post("/posts/:id", updatePost);

// // DELETE POST
function deletePost(req, res) {
  let { id } = req.params;

  let postIndex = posts.findIndex((p) => p.id === id);

  if (postIndex === -1) {
    return res.status(404).send("Post Not Found");
  }

  posts.splice(postIndex, 1);

  res.redirect("/posts");
}

// // DELETE THROUGH DELETE API
app.delete("/posts/:id", deletePost);

// // DELETE THROUGH HTML FORM
app.post("/posts/:id/delete", deletePost);

// START SERVER
app.listen(port, () => {
  console.log(`APP IS RUNNING AT ${port}`);
});

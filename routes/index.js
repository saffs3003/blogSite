import express from "express";
import bodyParser from "body-parser";
import path, { dirname } from "path";
import { fileURLToPath } from "url";

const app = express();
const port = 3000;

const __dirname = dirname(fileURLToPath(import.meta.url));
const __projectRoot = dirname(__dirname);

const blog = [
  {
    id: 1,
    title: "first blog",
    body: "firs asdas",
  },
  {
    id: 2,
    title: "second blog",
    body: "second asdas",
  },
];

app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");

app.set("views", path.join(__projectRoot, "views"));
app.use(express.static(path.join(__projectRoot, "public")));
console.log("root to public", path.join(__projectRoot, "public"));

app.get("/", (req, res) => {
  res.render("dashboard.ejs", {
    blogs: blog,
  });
});

app.post("/create/new", (req, res) => {
  if (req.body["content"] && req.body["title"]) {
    let blogUuid = blog.length + 1;
    console.log(
      "blog id:",
      blogUuid,
      "title:",
      req.body["title"],
      req.body["content"]
    );
    let data = {
      id: req.body["id"],
      title: req.body["title"],
      body: req.body["content"],
    };
    blog.push(data);
  }

  res.redirect("/");
});

app.listen(port, () => {
  console.log("Listening at port", port);
});

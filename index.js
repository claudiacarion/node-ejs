import express from "express";
import crochetRouter from "./routes/crochet.js";
import knitRouter from "./routes/knit.js";
import toolsRouter from "./routes/tools.js";
import * as path from "path";
import 'dotenv/config'

const app = express();
const port = process.env.PORT;
const __dirname = path.resolve();

app.set("view engine", "ejs");

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.render(path.join(__dirname, "views/pages/index"), {
    title: "Crochet & Knitting 101",
    className: "main-container",
    subtitle: "Crochet vs Knitting",
    description:
      "People often mix up crochet and knitting. While both are fiber crafts, the techniques are very different from each other, and crafters who know one might not know the other. Read more about each craft on this website.",
    docTitle: "Crochet vs Knitting",
    type: "main",
    active: "home",
  });
});

app.use("/crochet", crochetRouter);

app.use("/knitting", knitRouter);

app.use("/tools", toolsRouter);

app.listen(port, () => console.log(`Listening on Port ${port}`));

import express from "express";
import * as path from "path";
import { yarnTypes } from "../data/data.js"
import { otherTools } from "../data/data.js"

const toolsRouter = express.Router();
const __dirname = path.resolve();

toolsRouter.get("/", (req, res) => {
  res.render(path.join(__dirname, "views/pages/index"), {
    title: "Tools",
    subtitle: "Tools",
    description:
      "Apart from yarn and a hook or needles, there are other tools you can use that make crocheting or knitting easier.",
    className: "card__tools",
    docTitle: "Crochet vs Knitting | Tools",
    link: "",
    linkText: "",
    type: "tools",
    active: "tools",
    yarnArray: yarnTypes,
    toolsArray: otherTools
  });
});

export default toolsRouter;

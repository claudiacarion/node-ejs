import express from "express";
import * as path from "path";

const crochetRouter = express.Router();
const __dirname = path.resolve();

crochetRouter.get("/", (req, res) => {
  res.render(path.join(__dirname, "views/pages/craft"), {
    title: "What is Crochet?",
    className: "card__crochet",
    subtitle: "Crochet",
    description:
      "Crochet is a craft where a single hooked needle is used to pull loops of yarn through one another to create fabric. By making a series of basic stitches—like chains, single crochet, or double crochet—and following a pattern or design, the crafter builds rows or rounds of textured material. The size of the hook, the type of yarn, and the stitch choices all affect how the finished piece looks and feels.",
    linkText: "Read more about Hooks",
    link: "/crochet/hooks",
    docTitle: "Crochet vs Knitting | Crochet",
    type: "crochet",
    active: "crochet",
  });
});

crochetRouter.get("/hooks", (req, res) => {
  res.render(path.join(__dirname, "views/pages/index"), {
    title: "Crochet Tools",
    subtitle: "Hooks",
    description:
      "A crochet hook is a handheld tool with a small hook at one end, designed to catch and pull yarn through loops to form stitches. Crochet hooks come in different sizes and materials—such as metal, wood, plastic, or bamboo—which affect the tension and feel of the work. The size of the hook helps determine how tight or loose the stitches are, shaping the texture and drape of the finished piece.",
    className: "card__crochet",
    link: "",
    linkText: "",
    docTitle: "Crochet vs Knitting | Hooks",
    type: "hooks",
    active: "crochet",
  });
});

export default crochetRouter;

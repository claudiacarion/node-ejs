import express from "express";
import * as path from "path";

const knitRouter = express.Router();
const __dirname = path.resolve();

knitRouter.get("/", (req, res) => {
  res.render(path.join(__dirname, "views/pages/craft"), {
    title: "What is Knitting?",
    className: "card__knit",
    subtitle: "Knitting",
    description:
      "Knitting is a craft where yarn is worked into fabric using two needles to form a series of interlocking loops. By combining basic stitches like knit and purl, the knitter creates patterns, textures, and shapes. The type of yarn, needle size, and stitch pattern all affect the look and feel of the finished item.",
    linkText: "Read more about Needles",
    link: "/knitting/needles",
    docTitle: "Crochet vs Knitting | Knitting",
    type: "knitting",
    active: "knitting",
  });
});

knitRouter.get("/needles", (req, res) => {
  res.render(path.join(__dirname, "views/pages/index"), {
    title: "Knitting Tools",
    className: "card__knit",
    subtitle: "Needles",
    description:
      "Knitting needles are slender tools, usually used in pairs, that hold and form loops of yarn to create knitted fabric. They come in various lengths, sizes, and materials like metal, wood, or plastic, which influence stitch size and comfort while knitting. By moving stitches from one needle to the other, knitters build rows of interlocking loops that make up the finished piece.",
    docTitle: "Crochet vs Knitting | Needles",
    type: "needles",
    active: "knitting",
  });
});

export default knitRouter;

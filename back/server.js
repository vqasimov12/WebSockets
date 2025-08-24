import express from "express";
import cors from "cors";   
import { createShortUrl, redirectUrl, getAllUrls } from "./controller.js";

const app = express();

app.use(cors());              
app.use(express.json());      

app.post("/create", createShortUrl);
app.get("/all-urls", getAllUrls);
app.get("/:code", redirectUrl);

app.listen(3000, () => console.log("Server running on http://localhost:3000"));

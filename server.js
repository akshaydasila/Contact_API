import express from "express"; // to create the server
import mongoose from "mongoose"; // to connect to the database
//import bodyParser from "express"; // to parse the body of the request
import path from "path";
import { userRegister } from "./Controllers/user1.js";

import userRouter from "./routes/user.js";
import contactRouter from "./routes/contact.js";

import { config } from "dotenv";
import cors from "cors";

const app = express();

app.use(express.json());
// app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (CSS, images, frontend JS) from the "public" folder
app.use(express.static(path.join(process.cwd(), "public")));

// .envsetup
config({ path: ".env" });

// cors-- cross origin resource system
app.use(
  cors({
    origin: true,
    methods: ["POST", "PUT", "DELETE", "GET"],
    credentials: true,
  }),
);

// const contacts = [
//   {id: 1, name: "Akshay", email: "akshay@example.com", phone: "1234567890" },
//   {id: 2, name: "John", email: "john@example.com",phone: "0987654321"},
//   {id: 3, name: "Jane", email: "jane@example.com", phone: "1122334455"},
//   {id: 4, name: "Bob", email: "bob@example.com", phone: "5555555555"},
// ];

mongoose
  .connect(process.env.MongoUrl, { dbName: "NodeJs_express_api_series" })
  .then(() => console.log("MongoDb successfully  Connected..!"))
  .catch((error) => console.log(error));

// user router
app.use("/api/user", userRouter);

// contact router
app.use("/api/contact", contactRouter);

// home route
app.get("/", (req, res) => {
  res.render("index.ejs");
});

// HOW YOU CREATE A DATABASE IN MONGO DB COMPASS
app.post("/", userRegister);

const port = 1000;
app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});

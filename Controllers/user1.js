import { User } from "../Models/User.js";

export const userRegister = async (req, res) => {
  // console.log(req.body);
  // res.send("data received successfully");

  const { name, email, age, password } = req.body;
  try {
    // DESTRUCTURE
    // const user = new User({
    //   name: req.body.name,
    //   email: req.body.email,
    //   password: req.body.password,
    const user = await User.create({
      name,
      email,
      age,
      password,
    });
    console.log("data received successfully", user);
    res.send(`<!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Mission Accomplished</title>
          <link rel="stylesheet" href="/style.css" />
        </head>
        <body>
          <h1>Data Received Successfully</h1>
          <a href="/" style="color: #eab308; text-decoration: none; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase;">
            ← Return to Flight Deck
          </a>
        </body>
      </html>
    `);
  } catch (error) {
    console.log(error);
    return res.status(400).send(`
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <link rel="stylesheet" href="/style.css" />
        </head>
        <body>
          <h1 style="border-color: #ef4444; background: #7f1d1d;">Error: ${error.message}</h1>
        </body>
      </html>`);
  }
};

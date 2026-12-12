import { User } from "../Models/User.js";
import bcrypt from "bcryptjs"; // to hash the password
import jwt from "jsonwebtoken";


// user registration
export const userRegistration = async (req, res) => {
  const { name, email, password } = req.body;

  // const name = req.body.name;
  // const email = req.body.email;
  // const password = req.body.password;

  // check if the user already exists in the database
  let user = await User.findOne({ email });

  if (user) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  // hash the password with a salt of 10

  user = await User.create({
    // create a new user
    name,
    email,
    password: hashedPassword, // store the hashed password
  });

  res.json({
    message: "User registered successfully",
    user,
  });
};

// user login
export const userLogin = async (req, res) => {
  const { email, password } = req.body;

  // find the user by email
  const user = await User.findOne({ email });

  if (!user) {
    return res.status(400).json({ message: "Invalid user credentials" });
  }

  // check if the password is correct
  //const validPassword = user.password === password;
  // in a real application, you should hash the password and compare the hash

  // compare the hashed password with the password entered by the user
  const validPassword = await bcrypt.compare(password, user.password);

  if (!validPassword) {
    return res.status(404).json({ message: "Invalid password" });
  }

  // gives us token which we can use o jwt/io
  const token = jwt.sign({ userId: user._id }, process.env.JWT_Secret, {
    expiresIn: "1d",
  }); // user._id is the id of the user given by the mongodb compass

  res.json({
    message: `${user.name} logged in successfully`,
    token,
  });
};

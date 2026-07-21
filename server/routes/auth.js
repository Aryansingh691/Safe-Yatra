import express from "express";
import Tourist from "../models/Tourist.js";

const router = express.Router();

// LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await Tourist.findOne({ email, password });

    if (!user) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    res.json({ user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  try {
  
    const existingUser = await Tourist.findOne({ email });

    if (existingUser) {
      return res.status(409).json({ msg: "User Already Exists" });
    }

    // if(existingUser) {
    //   alert("user alredy exist");
    //   return res.json({msg: "user already exist"})
    // }
  
    const user = await Tourist.create({ name, email, password });

    res.status(201).json({
      msg: "User registered successfully",
      user,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});


export default router;
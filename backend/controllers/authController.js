import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

//login for employee and admin
//POST /api/auth/login

export const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // Validate required fields
    if (!email || !password || !role) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    // Validate role
    const allowedRoles = ["ADMIN", "TRAINER", "STUDENT"];

    if (!allowedRoles.includes(role)) {
      return res.status(400).json({
        message: "Invalid role"
      });
    }

    // Next: Find user in MongoDB
    const user = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }
    if (user.role !== role) {
      return res.status(403).json({
        message: "You are not authorized to access this portal"
      });
    }

    const payload = {
      userId: user._id.toString(),
      name: user.name,
      role: user.role,
      email: user.email,
    }
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "7d" })
    //jwt.sign generates a JWT using the data in a format xxx.yyy.zzz = header.payload.signature

    return res.status(200).json({
      message: "Login successful",
      token,
      user: payload
    })
  }
   catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error"
    });
  }
};
const User = require("../model/userModel");

const controller = {
  async createUser(req, res) {
    try {
      const { name, age, mobile, email, password } = req.body;

      const postedData = await User.create({
        name,
        age,
        mobile,
        email,
        password,
      });

      res.status(200).json({
        status: true,
        message: "User Registered Successfully",
        data: postedData,
      });
    } catch (error) {
      res.status(500).json({ message: "Something went wrong", error });
    }
  },

  async userlist(req, res) {
    try {
      const userData = await User.find();

      res.status(200).json({
        status: true,
        data: userData,
      });
    } catch (error) {
      res.status(500).json({ message: "Something went wrong", error });
    }
  },

  user(req, res) {},

  updateUser(req, res) {},

  deleteUser(req, res) {},
};

module.exports = controller;

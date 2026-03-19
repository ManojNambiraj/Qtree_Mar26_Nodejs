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

  async user(req, res) {
    try {
      const { id } = req.params;

      const userData = await User.findOne({ _id: id });

      res.status(200).json({ status: true, data: userData });
    } catch (error) {
      res.status(500).json({ message: "Something went wrong", error });
    }
  },

  async updateUser(req, res) {
    try {
      const { id } = req.params;
      const { name, age, mobile, email, password } = req.body;

      const userData = await User.findOne({ _id: id });

      if (userData) {
        const updatedData = await User.updateOne(
          { _id: id },
          {
            name,
            age,
            mobile,
            email,
            password,
          },
        );

        res.status(200).json({ status: true, updatedData });
      } else {
        res.status(404).json({ status: false, message: "User not found" });
      }
    } catch (error) {
      res.status(500).json({ message: "Something went wrong", error });
    }
  },

  async deleteUser(req, res) {
    try {
      const { id } = req.params;

      const userData = await User.findOne({ _id: id });

      if (userData) {
        const deleteData = await User.deleteOne({_id: id})
        res.status(200).json({ status: true, deleteData });
      } else {
        res.status(404).json({ status: false, message: "User not found" });
      }
    } catch (error) {
      res.status(500).json({ message: "Something went wrong", error });
    }
  },
};

module.exports = controller;

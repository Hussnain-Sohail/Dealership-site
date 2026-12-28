const User = require("../model/UserSchema.cjs");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

async function AccountInformationController(req, res) {
  try {

    const account = await User.findOne({ Name: req.user.Name }).select("-Password");

    if (!account)
      res.status(401).json({ message: "Account not found", account: null });
    else
      res.status(200).json({ message: "", account: account, isAdmin: account.Role === "admin" });

  } catch (error) {
    console.error(error);
  }
}

async function Logout(req, res) {
  try {
    res.clearCookie('RefreshToken', { httpOnly: true });
    return res.status(200).json({ message: "" });
  }
  catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
}

async function DeleteAccount(req, res) {
  const { name, password } = req.body;

  if (!name || !password)
    return res.status(401).json({ message: 'All fields are required for Deleting Account' });

  const FindUser = await User.findOne({ Name: name });
  if (!FindUser)
    return res.status(401).json({ message: 'User not found' });

  const checkPassword = await bcrypt.compare(password, FindUser.Password);
  if (!checkPassword)
    return res.status(403).json({ message: "Invalid password" });

  if (FindUser.Orders.length > 0)
    return res.status(401).json({ message: 'Pending orders cannot delete Account' });

  await User.findByIdAndDelete(FindUser._id);
  res.clearCookie("RefreshToken", { httpOnly: true });
  return res.status(200).json({ message: 'Account deleted successfully' });
}


async function SeeMyOrders(req, res) {
  try {
    const FindUser = await User.findOne({ Name: req.user.Name });

    if (!FindUser)
      return res.status(400).json({ message: "User not found" });

    const orders = FindUser.Orders;
    return res.status(200).json({ orders: orders })
  }
  catch (error) {
    console.error(error);
  }
}
module.exports = { AccountInformationController, SeeMyOrders, Logout, DeleteAccount };

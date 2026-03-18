const router = require("express").Router()
const userController = require("../controller/userController")

router.post("/create", userController.createUser)
router.get("/userlist", userController.userlist)
router.get("/users", userController.user)
router.put("/edit", userController.updateUser)
router.delete("/delete", userController.deleteUser)

module.exports = router
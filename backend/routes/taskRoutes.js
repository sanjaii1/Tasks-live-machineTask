const express = require("express");
const router = express.Router();
const {getTasks,createTask,updateTask,deleteTask}=require("../controllers/taskController")


router.post("/",createTask);
router.get("/", getTasks);
router.put("/:id", updateTask);
router.delete("/:id",deleteTask)   


module.exports = router;
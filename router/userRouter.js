const express = require('express')
const router = express.Router()
const userController = require('../controller/userController')

router.get('/login',userController.getUserLogin)
router.get('/register',userController.getUserRegister)
router.get('/home',userController.getHomePage)

module.exports = router
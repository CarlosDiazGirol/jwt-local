const express = require('express')
const router = express.Router()
const { getBooks, addBook } = require('../controllers/bookController')
const authenticateJWT = require('../middlewares/authMiddleware')


router.get('/books', authenticateJWT, getBooks)
router.post('/books', authenticateJWT, addBook)

module.exports = router
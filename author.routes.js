const express = require('express');
const db = require("../db");
const controller = require('../controllers/book.controller');
const router = express.Router();

router.get('/', controller.getAllAuthors);
router.get('/:id', controller.getAuthorsById);
router.post('/' , controller.createAuthor);

module.exports = router;

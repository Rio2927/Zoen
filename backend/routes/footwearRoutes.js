const express = require('express');
const router = express.Router();
const footwearController = require('../controllers/footwearController');
const validate = require('../middleware/validate');
const { productCreateSchema, productDeleteSchema } = require('../validators/productValidators');

router.get('/footwear', footwearController.getFootwear);
router.post('/footwear', validate(productCreateSchema), footwearController.addFootwear);
router.delete('/footwear', validate(productDeleteSchema), footwearController.deleteFootwear);

module.exports = router;

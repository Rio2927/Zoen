const express = require('express');
const { getMobiles, addMobile, deleteMobile } = require('../controllers/mobileController');
const validate = require('../middleware/validate');
const { productCreateSchema, productDeleteSchema } = require('../validators/productValidators');
const router = express.Router();

router.get('/mobiles', getMobiles);
router.post('/mobiles', validate(productCreateSchema), addMobile);
router.delete('/mobiles', validate(productDeleteSchema), deleteMobile);

module.exports = router;

'use strict';

const router = require('express').Router();
const test = require('../controller/testController');

/**
 * @route GET /api/test
 * @description Health check endpoint
 */
router.route('/test')
  .get(test);

module.exports = router;

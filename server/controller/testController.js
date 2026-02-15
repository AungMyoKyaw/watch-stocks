'use strict';

/**
 * Health check controller
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
function test(req, res) {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
}

module.exports = test;

'use strict';

const router = require('express').Router();
const finance = require('../controller/financeController');

/**
 * @route GET /api/finance/:stockCode
 * @description Get historical stock data for a given stock symbol
 * @param {string} stockCode - Stock symbol (e.g., AAPL, GOOGL)
 * @query {string} period - Time period (yr, sm, tm, om, w)
 */
router.route('/finance/:stockCode')
  .get(finance.getFinanceData);

/**
 * @route GET /api/ticker
 * @description Search for stock tickers
 * @query {string} search - Search term
 */
router.route('/ticker/')
  .get(finance.tickerSearch);

module.exports = router;

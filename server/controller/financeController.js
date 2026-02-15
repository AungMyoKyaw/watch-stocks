'use strict';

const financeApi = require('yahoo-finance-data');
const myapi = new financeApi();

/**
 * Get date range based on period type
 * @param {string} period - Period type (yr, sm, tm, om, w)
 * @returns {Object} Object with start and end date strings
 */
function getDateRange(period) {
  const end = new Date();
  let start = new Date();

  switch (period) {
    case 'yr':
      start.setFullYear(start.getFullYear() - 1);
      break;
    case 'sm':
      start.setMonth(start.getMonth() - 6);
      break;
    case 'tm':
      start.setMonth(start.getMonth() - 3);
      break;
    case 'om':
      start.setMonth(start.getMonth() - 1);
      break;
    case 'w':
      start.setDate(start.getDate() - 7);
      break;
    default:
      start.setFullYear(start.getFullYear() - 1);
  }

  return { start, end };
}

/**
 * Format date to YYYY-MM-DD string
 * @param {Date} date - Date object to format
 * @returns {string} Formatted date string
 */
function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getFinanceData(req, res) {
  const stockCode = req.params.stockCode;

  // Input validation
  if (!stockCode || typeof stockCode !== 'string') {
    return res.status(400).json({ error: 'Invalid stock code' });
  }

  const period = req.query.period || 'yr';
  const { start, end } = getDateRange(period);

  const startDateStr = formatDate(start);
  const endDateStr = formatDate(end);

  myapi.getHistoricalData(stockCode, startDateStr, endDateStr)
    .then((data) => {
      res.json(data);
    })
    .catch((err) => {
      res.status(500).json({ error: err.message || 'Failed to fetch stock data' });
    });
}

function tickerSearch(req, res) {
  const searchWord = req.query.search;

  // Input validation
  if (!searchWord || typeof searchWord !== 'string') {
    return res.status(400).json({ error: 'Invalid search query' });
  }

  myapi.ticker(searchWord)
    .then((data) => {
      res.status(200).json(data);
    })
    .catch((err) => {
      res.status(500).json({ error: err.message || 'Ticker search failed' });
    });
}

module.exports = {
  getFinanceData,
  tickerSearch
};

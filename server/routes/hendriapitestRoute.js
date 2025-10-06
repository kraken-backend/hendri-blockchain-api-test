// Path: server/routes/hendriapitestRoute.js

/**
 * Hendri API Test Routes
 * Routes untuk test assignment - Smart Contract Integration
 * 
 * @routes /api/v1/hendriapitset
 * @author Hendri - Test Assignment for BlockChain MarketingGuru
 */

const express = require('express');
const router = express.Router();
const {
    healthCheck,
    testConnection,
    verifyDeployment,
    getContractInfo,
    getTokenDetails,
    getBalance,
    getNetworkInfo,
    getAllData
} = require('../controllers/hendriapitestController');

/**
 * @route   GET /api/v1/hendriapitset/health
 * @desc    Health check endpoint
 * @access  Public
 */
router.route('/health').get(healthCheck);

/**
 * @route   GET /api/v1/hendriapitset/test-connection
 * @desc    Test blockchain RPC connection
 * @access  Public
 */
router.route('/test-connection').get(testConnection);

/**
 * @route   GET /api/v1/hendriapitset/verify-deployment
 * @desc    Verify smart contract deployment on Sepolia
 * @access  Public
 */
router.route('/verify-deployment').get(verifyDeployment);

/**
 * @route   GET /api/v1/hendriapitset/contract-info
 * @desc    Get basic contract information (name, symbol, decimals)
 * @access  Public
 */
router.route('/contract-info').get(getContractInfo);

/**
 * @route   GET /api/v1/hendriapitset/token-details
 * @desc    Get token details with total supply
 * @access  Public
 */
router.route('/token-details').get(getTokenDetails);

/**
 * @route   GET /api/v1/hendriapitset/balance/:address
 * @desc    Get balance of specific Ethereum address
 * @access  Public
 * @param   {string} address - Ethereum address
 * @example /api/v1/hendriapitset/balance/0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb
 */
router.route('/balance/:address').get(getBalance);

/**
 * @route   GET /api/v1/hendriapitset/network-info
 * @desc    Get Sepolia network information
 * @access  Public
 */
router.route('/network-info').get(getNetworkInfo);

/**
 * @route   GET /api/v1/hendriapitset/all-data
 * @desc    Get all blockchain data in one request (for demo)
 * @access  Public
 */
router.route('/all-data').get(getAllData);

module.exports = router;
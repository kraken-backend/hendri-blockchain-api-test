// Path: server/controllers/hendriapitestController.js

/**
 * Hendri API Test Controller
 * Controller untuk test assignment - Smart Contract Integration
 * 
 * @controller hendriapitestController
 * @description Handle HTTP requests untuk blockchain data dari USDC_test smart contract
 * @endpoint /api/v1/hendriapitset/*
 * @author Hendri - Test Assignment for BlockChain MarketingGuru
 */

const blockchainService = require('../utils/blockchainService');
const asyncErrorHandler = require('../middlewares/helpers/asyncErrorHandler');
const ErrorHandler = require('../utils/errorHandler');

/**
 * Test blockchain connection
 * @endpoint GET /api/v1/hendriapitset/test-connection
 * @access Public
 */
exports.testConnection = asyncErrorHandler(async (req, res, next) => {
    console.log('\n[Controller] Testing Connection...');

    const connectionStatus = await blockchainService.testConnection();

    res.status(200).json({
        success: true,
        message: 'Blockchain connection successful',
        data: connectionStatus,
        timestamp: new Date().toISOString()
    });
});

/**
 * Verify smart contract deployment
 * @endpoint GET /api/v1/hendriapitset/verify-deployment
 * @access Public
 */
exports.verifyDeployment = asyncErrorHandler(async (req, res, next) => {
    console.log('\n[Controller] Verifying Deployment...');

    const deploymentStatus = await blockchainService.verifyContractDeployment();

    if (!deploymentStatus.isDeployed) {
        return next(new ErrorHandler('Smart contract is not deployed on Sepolia', 404));
    }

    res.status(200).json({
        success: true,
        message: 'Contract deployment verified successfully',
        data: deploymentStatus,
        timestamp: new Date().toISOString()
    });
});

/**
 * Get contract basic information
 * @endpoint GET /api/v1/hendriapitset/contract-info
 * @access Public
 */
exports.getContractInfo = asyncErrorHandler(async (req, res, next) => {
    console.log('\n[Controller] Fetching Contract Info...');

    const contractInfo = await blockchainService.getContractInfo();

    res.status(200).json({
        success: true,
        message: 'Contract information retrieved successfully',
        data: contractInfo,
        timestamp: new Date().toISOString()
    });
});

/**
 * Get token details with total supply
 * @endpoint GET /api/v1/hendriapitset/token-details
 * @access Public
 */
exports.getTokenDetails = asyncErrorHandler(async (req, res, next) => {
    console.log('\n[Controller] Fetching Token Details...');

    const tokenDetails = await blockchainService.getTokenDetails();

    res.status(200).json({
        success: true,
        message: 'Token details retrieved successfully',
        data: tokenDetails,
        timestamp: new Date().toISOString()
    });
});

/**
 * Get balance of specific Ethereum address
 * @endpoint GET /api/v1/hendriapitset/balance/:address
 * @access Public
 * @param {string} address - Ethereum address (URL parameter)
 */
exports.getBalance = asyncErrorHandler(async (req, res, next) => {
    console.log('\n[Controller] Fetching Balance...');

    const { address } = req.params;

    if (!address) {
        return next(new ErrorHandler('Address parameter is required', 400));
    }

    const balanceInfo = await blockchainService.getAddressBalance(address);

    res.status(200).json({
        success: true,
        message: 'Balance retrieved successfully',
        data: balanceInfo,
        timestamp: new Date().toISOString()
    });
});

/**
 * Get Sepolia network information
 * @endpoint GET /api/v1/hendriapitset/network-info
 * @access Public
 */
exports.getNetworkInfo = asyncErrorHandler(async (req, res, next) => {
    console.log('\n[Controller] Fetching Network Info...');

    const networkInfo = await blockchainService.getNetworkInfo();

    res.status(200).json({
        success: true,
        message: 'Network information retrieved successfully',
        data: networkInfo,
        timestamp: new Date().toISOString()
    });
});

/**
 * Get all blockchain data (combined endpoint for demo)
 * @endpoint GET /api/v1/hendriapitset/all-data
 * @access Public
 */
exports.getAllData = asyncErrorHandler(async (req, res, next) => {
    console.log('\n[Controller] Fetching ALL Blockchain Data...');

    // Fetch all data in parallel
    const [deploymentStatus, contractInfo, tokenDetails, networkInfo] = await Promise.all([
        blockchainService.verifyContractDeployment(),
        blockchainService.getContractInfo(),
        blockchainService.getTokenDetails(),
        blockchainService.getNetworkInfo()
    ]);

    console.log('\n[Controller] All Data Fetched Successfully!');

    res.status(200).json({
        success: true,
        message: 'All blockchain data retrieved successfully',
        data: {
            deployment: deploymentStatus,
            contract: contractInfo,
            token: tokenDetails,
            network: networkInfo
        },
        timestamp: new Date().toISOString()
    });
});

/**
 * Health check endpoint
 * @endpoint GET /api/v1/hendriapitset/health
 * @access Public
 */
exports.healthCheck = asyncErrorHandler(async (req, res, next) => {
    res.status(200).json({
        success: true,
        message: 'Hendri API Test is running',
        service: 'Smart Contract Integration API',
        version: '1.0.0',
        author: 'Hendri',
        timestamp: new Date().toISOString()
    });
});
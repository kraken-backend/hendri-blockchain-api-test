// Path: server/config/blockchain.js

/**
 * Blockchain Configuration
 * Configuration file untuk blockchain integration
 * 
 * @config blockchain
 * @description Smart contract and RPC configuration for Sepolia Testnet
 * @author Hendri - Test Assignment for BlockChain MarketingGuru
 */

/**
 * Sepolia Testnet Configuration
 */
const SEPOLIA_CONFIG = {
    // Network Details
    NETWORK_NAME: 'Sepolia Testnet',
    CHAIN_ID: 11155111,
    
    // RPC Endpoint
    RPC_URL: process.env.SEPOLIA_RPC_URL || 'https://sepolia.infura.io/v3/7a9423c627024f42b2f5ed2e6f3e1c2b',
    
    // Smart Contract Address
    CONTRACT_ADDRESS: process.env.USDC_CONTRACT_ADDRESS || '0xf1a2284d637922fbbBE5D7c84d5B3dE6426c5adD',
    
    // Explorer
    EXPLORER_URL: 'https://sepolia.etherscan.io',
    EXPLORER_API: 'https://api-sepolia.etherscan.io/api',
    
    // Gas Configuration (optional, for future write operations)
    GAS_LIMIT: 100000,
    MAX_FEE_PER_GAS: null, // Will use network default
    MAX_PRIORITY_FEE_PER_GAS: null, // Will use network default
};

/**
 * Smart Contract ABI
 * Minimal ERC20 interface for USDC_test token
 */
const CONTRACT_ABI = [
    // Read-only functions
    "function name() view returns (string)",
    "function symbol() view returns (string)",
    "function decimals() view returns (uint8)",
    "function totalSupply() view returns (uint256)",
    "function balanceOf(address) view returns (uint256)",
    
    // Write functions (for future use)
    "function transfer(address to, uint256 amount) returns (bool)",
    
    // Events
    "event Transfer(address indexed from, address indexed to, uint256 value)"
];

/**
 * Validate blockchain configuration
 * @returns {Object} Validation result
 */
const validateConfig = () => {
    const errors = [];
    
    if (!SEPOLIA_CONFIG.RPC_URL) {
        errors.push('RPC_URL is not configured');
    }
    
    if (!SEPOLIA_CONFIG.CONTRACT_ADDRESS) {
        errors.push('CONTRACT_ADDRESS is not configured');
    }
    
    if (SEPOLIA_CONFIG.CONTRACT_ADDRESS && !SEPOLIA_CONFIG.CONTRACT_ADDRESS.startsWith('0x')) {
        errors.push('CONTRACT_ADDRESS must start with 0x');
    }
    
    return {
        valid: errors.length === 0,
        errors
    };
};

/**
 * Get contract explorer URL
 * @param {string} address - Contract address
 * @returns {string} Etherscan URL
 */
const getExplorerUrl = (address = SEPOLIA_CONFIG.CONTRACT_ADDRESS) => {
    return `${SEPOLIA_CONFIG.EXPLORER_URL}/address/${address}`;
};

/**
 * Get transaction explorer URL
 * @param {string} txHash - Transaction hash
 * @returns {string} Etherscan URL
 */
const getTxExplorerUrl = (txHash) => {
    return `${SEPOLIA_CONFIG.EXPLORER_URL}/tx/${txHash}`;
};

/**
 * Export configuration
 */
module.exports = {
    SEPOLIA_CONFIG,
    CONTRACT_ABI,
    validateConfig,
    getExplorerUrl,
    getTxExplorerUrl
};
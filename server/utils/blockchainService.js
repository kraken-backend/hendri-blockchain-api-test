// Path: server/utils/blockchainService.js

/**
 * Blockchain Service
 * Utility untuk interact dengan smart contract di Sepolia Testnet
 * 
 * @service blockchainService
 * @description Service layer untuk fetch blockchain data dari USDC_test smart contract
 * @author Hendri - Test Assignment for BlockChain MarketingGuru
 */

const { ethers } = require('ethers');

// Blockchain Configuration
const SEPOLIA_RPC_URL = process.env.SEPOLIA_RPC_URL || 'https://sepolia.infura.io/v3/7a9423c627024f42b2f5ed2e6f3e1c2b';
const CONTRACT_ADDRESS = process.env.USDC_CONTRACT_ADDRESS || '0xf1a2284d637922fbbBE5D7c84d5B3dE6426c5adD';

// Initialize Provider
const provider = new ethers.JsonRpcProvider(SEPOLIA_RPC_URL);

// Smart Contract ABI (Interface)
const CONTRACT_ABI = [
    "function name() view returns (string)",
    "function symbol() view returns (string)",
    "function decimals() view returns (uint8)",
    "function totalSupply() view returns (uint256)",
    "function balanceOf(address) view returns (uint256)"
];

/**
 * Get contract instance
 * @returns {ethers.Contract} Contract instance
 * @private
 */
const getContract = () => {
    return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
};

/**
 * Verify smart contract deployment on Sepolia
 * @function verifyContractDeployment
 * @returns {Promise<Object>} Deployment status and network info
 * @throws {Error} If contract verification fails
 */
exports.verifyContractDeployment = async () => {
    try {
        console.log('\n[Blockchain Service] Verifying Contract Deployment...');
        console.log(`  ├─ Network: Sepolia Testnet`);
        console.log(`  ├─ RPC URL: ${SEPOLIA_RPC_URL}`);
        console.log(`  └─ Contract Address: ${CONTRACT_ADDRESS}`);

        // Check if contract has code (is deployed)
        const code = await provider.getCode(CONTRACT_ADDRESS);
        const isDeployed = code !== '0x';

        // Get network info
        const network = await provider.getNetwork();
        const blockNumber = await provider.getBlockNumber();

        console.log(`\n[Blockchain Service] Deployment Status: ${isDeployed ? 'DEPLOYED' : 'NOT DEPLOYED'}`);
        console.log(`  ├─ Chain ID: ${network.chainId}`);
        console.log(`  └─ Current Block: ${blockNumber}`);

        return {
            isDeployed,
            contractAddress: CONTRACT_ADDRESS,
            network: {
                name: network.name,
                chainId: Number(network.chainId)
            },
            blockNumber
        };
    } catch (error) {
        console.error('[Blockchain Service] ❌ Error verifying deployment:', error.message);
        throw new Error(`Failed to verify contract deployment: ${error.message}`);
    }
};

/**
 * Get basic contract information
 * @function getContractInfo
 * @returns {Promise<Object>} Contract info (name, symbol, decimals)
 * @throws {Error} If fetching contract info fails
 */
exports.getContractInfo = async () => {
    try {
        console.log('\n[Blockchain Service] Fetching Contract Information...');

        const contract = getContract();

        // Fetch contract data in parallel
        const [name, symbol, decimals] = await Promise.all([
            contract.name(),
            contract.symbol(),
            contract.decimals()
        ]);

        console.log(`\n[Blockchain Service] Contract Info Retrieved:`);
        console.log(`  ├─ Name: ${name}`);
        console.log(`  ├─ Symbol: ${symbol}`);
        console.log(`  └─ Decimals: ${decimals}`);

        return {
            address: CONTRACT_ADDRESS,
            name,
            symbol,
            decimals: Number(decimals)
        };
    } catch (error) {
        console.error('[Blockchain Service] Error fetching contract info:', error.message);
        throw new Error(`Failed to fetch contract info: ${error.message}`);
    }
};

/**
 * Get token details including total supply
 * @function getTokenDetails
 * @returns {Promise<Object>} Token details with formatted supply
 * @throws {Error} If fetching token details fails
 */
exports.getTokenDetails = async () => {
    try {
        console.log('\n[Blockchain Service] Fetching Token Details...');

        const contract = getContract();

        // Fetch all token data
        const [name, symbol, decimals, totalSupply] = await Promise.all([
            contract.name(),
            contract.symbol(),
            contract.decimals(),
            contract.totalSupply()
        ]);

        // Format total supply
        const formattedSupply = ethers.formatUnits(totalSupply, decimals);

        console.log(`\n[Blockchain Service] Token Details Retrieved:`);
        console.log(`  ├─ Name: ${name}`);
        console.log(`  ├─ Symbol: ${symbol}`);
        console.log(`  ├─ Decimals: ${decimals}`);
        console.log(`  ├─ Total Supply (raw): ${totalSupply.toString()}`);
        console.log(`  └─ Total Supply (formatted): ${formattedSupply} ${symbol}`);

        return {
            name,
            symbol,
            decimals: Number(decimals),
            totalSupply: totalSupply.toString(),
            totalSupplyFormatted: `${formattedSupply} ${symbol}`
        };
    } catch (error) {
        console.error('[Blockchain Service] Error fetching token details:', error.message);
        throw new Error(`Failed to fetch token details: ${error.message}`);
    }
};

/**
 * Get balance of specific Ethereum address
 * @function getAddressBalance
 * @param {string} address - Ethereum address to check
 * @returns {Promise<Object>} Balance information
 * @throws {Error} If address is invalid or fetching balance fails
 */
exports.getAddressBalance = async (address) => {
    try {
        console.log(`\n[Blockchain Service] Fetching Balance for Address...`);
        console.log(`  └─ Address: ${address}`);

        // Validate Ethereum address format
        if (!ethers.isAddress(address)) {
            throw new Error('Invalid Ethereum address format');
        }

        const contract = getContract();

        // Fetch balance and token info
        const [balance, symbol, decimals] = await Promise.all([
            contract.balanceOf(address),
            contract.symbol(),
            contract.decimals()
        ]);

        // Format balance
        const formattedBalance = ethers.formatUnits(balance, decimals);

        console.log(`\n[Blockchain Service] Balance Retrieved:`);
        console.log(`  ├─ Raw Balance: ${balance.toString()}`);
        console.log(`  └─ Formatted Balance: ${formattedBalance} ${symbol}`);

        return {
            address,
            balance: balance.toString(),
            balanceFormatted: `${formattedBalance} ${symbol}`,
            symbol
        };
    } catch (error) {
        console.error('[Blockchain Service] Error fetching balance:', error.message);
        throw new Error(`Failed to fetch balance: ${error.message}`);
    }
};

/**
 * Get Sepolia network information
 * @function getNetworkInfo
 * @returns {Promise<Object>} Network details (chain ID, block number, gas price)
 * @throws {Error} If fetching network info fails
 */
exports.getNetworkInfo = async () => {
    try {
        console.log('\n[Blockchain Service] Fetching Network Information...');

        // Fetch network data
        const network = await provider.getNetwork();
        const blockNumber = await provider.getBlockNumber();
        const feeData = await provider.getFeeData();

        const gasPriceGwei = feeData.gasPrice ? ethers.formatUnits(feeData.gasPrice, 'gwei') : 'N/A';

        console.log(`\n[Blockchain Service] Network Info Retrieved:`);
        console.log(`  ├─ Network: ${network.name}`);
        console.log(`  ├─ Chain ID: ${network.chainId}`);
        console.log(`  ├─ Block Number: ${blockNumber}`);
        console.log(`  └─ Gas Price: ${gasPriceGwei} Gwei`);

        return {
            name: network.name,
            chainId: Number(network.chainId),
            blockNumber,
            gasPrice: {
                raw: feeData.gasPrice ? feeData.gasPrice.toString() : 'N/A',
                gwei: gasPriceGwei
            }
        };
    } catch (error) {
        console.error('[Blockchain Service] Error fetching network info:', error.message);
        throw new Error(`Failed to fetch network info: ${error.message}`);
    }
};

/**
 * Test blockchain connection
 * @function testConnection
 * @returns {Promise<Object>} Connection status
 */
exports.testConnection = async () => {
    try {
        console.log('\n[Blockchain Service] Testing Blockchain Connection...');

        const blockNumber = await provider.getBlockNumber();

        console.log(`\n[Blockchain Service] Connection Successful!`);
        console.log(`  └─ Latest Block: ${blockNumber}`);

        return {
            connected: true,
            latestBlock: blockNumber
        };
    } catch (error) {
        console.error('[Blockchain Service] Connection Failed:', error.message);
        throw new Error(`Blockchain connection failed: ${error.message}`);
    }
};
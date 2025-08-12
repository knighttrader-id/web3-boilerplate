import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import * as dotenv from "dotenv"; dotenv.config();

const config: HardhatUserConfig = {
  solidity: "0.8.24",
  networks: {
    localhost: { url: "http://127.0.0.1:8545" },
    polygon: { url: process.env.POLYGON_RPC || "", accounts: [process.env.DEPLOYER_KEY || ""] },
    polygonAmoy: { url: process.env.POLYGON_AMOY_RPC || "", accounts: [process.env.DEPLOYER_KEY || ""] },
    arbitrum: { url: process.env.ARBITRUM_RPC || "", accounts: [process.env.DEPLOYER_KEY || ""] },
    arbSepolia: { url: process.env.ARB_SEPOLIA_RPC || "", accounts: [process.env.DEPLOYER_KEY || ""] },
    optimism: { url: process.env.OPTIMISM_RPC || "", accounts: [process.env.DEPLOYER_KEY || ""] },
    opSepolia: { url: process.env.OP_SEPOLIA_RPC || "", accounts: [process.env.DEPLOYER_KEY || ""] }
  }
};
export default config;

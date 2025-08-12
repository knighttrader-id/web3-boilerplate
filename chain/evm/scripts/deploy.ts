import { ethers, network } from "hardhat";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log(`Deploying with: ${deployer.address} to network: ${network.name}`);

  const Donations = await ethers.getContractFactory("Donations");
  const donations = await Donations.deploy();
  await donations.deployed();
  console.log("Donations deployed:", donations.address);

  const artifactsPath = resolve(__dirname, "../../../packages/artifacts/evm-artifacts/donations.ts");
  mkdirSync(resolve(artifactsPath, ".."), { recursive: true });
  const abi = donations.interface.formatJson();
  const content = `export const address = { devnet: "${donations.address}" }\nexport const abi = ${abi} as const\nexport default abi\n`;
  writeFileSync(artifactsPath, content);
  console.log("Artifacts updated:", artifactsPath);
}

main().catch((e) => { console.error(e); process.exit(1); });

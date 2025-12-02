Project Overview:

This project provides the base Hardhat environment for implementing a decentralised meeting scheduling smart contract. 
The contract to be developed will allow users to create meetings, vote on them, and automatically confirm a meeting once it reaches a predefined vote threshold.
This repository is intended to support the development, testing, and demonstration of that functionality.

Purpose of This Repository:

1. Build and test a decentralized smart contract for meeting scheduling.
2. Provide a working Hardhat setup for compiling, deploying, and testing contracts.
3. Demonstrate the functionality of the smart contract on a local blockchain.
4. Serve as a professional showcase for recruiters and others interested in blockchain development.

The available Hardhat Tasks:

List all tasks: npx hardhat help
Run automated tests: npx hardhat test
Run tests with gas reporting: REPORT_GAS=true npx hardhat test
Start a local blockchain: npx hardhat node
Deploy contract using Ignition: npx hardhat ignition deploy ./ignition/modules/Lock.js
const hre = require("hardhat");

async function main() {
    const threshold = 5; // Set your desired threshold here
    const MeetingScheduling = await hre.ethers.getContractFactory("meeting_scheduling");
    
    // Deploy the contract
    const deployedMeetingScheduling = await MeetingScheduling.deploy(threshold);
    
    
    
    // Log the contract address
    console.log("Contract deployed to:", deployedMeetingScheduling.target); // it didn't work with .adress, it shows deployed to undefined
}

// Run the deployment
main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
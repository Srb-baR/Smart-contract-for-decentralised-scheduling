require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config(); // Load environment variables from the .env file



module.exports = {
  solidity: "0.8.2",
  networks: {
    ganache: {
      url: "http://127.0.0.1:7545",
      accounts: ["0x992d8c709ed041b09b2953c13fef0a8625ea9ded0abf47365b9d9de168def972"] //one of the P keys in the ganache UI     
    }
  }
};

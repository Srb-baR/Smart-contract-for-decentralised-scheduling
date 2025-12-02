//Configuring ethers
const contractAddress = '0x5d8EC67C37633795894Ef60730c5A8d32dd1b598';
const contractABI = [
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "_threshold",
        "type": "uint256"
      }
    ],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "_title",
        "type": "string"
      }
    ],
    "name": "createMeeting",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getAllMeetings",
    "outputs": [
      {
        "components": [
          {
            "internalType": "uint256",
            "name": "id",
            "type": "uint256"
          },
          {
            "internalType": "string",
            "name": "title",
            "type": "string"
          },
          {
            "internalType": "uint256",
            "name": "nbrvotes",
            "type": "uint256"
          },
          {
            "internalType": "bool",
            "name": "status",
            "type": "bool"
          }
        ],
        "internalType": "struct meeting_scheduling.Meeting[]",
        "name": "",
        "type": "tuple[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "meetingId",
        "type": "uint256"
      }
    ],
    "name": "getMeeting",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      },
      {
        "internalType": "string",
        "name": "",
        "type": "string"
      },
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      },
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "name": "hasVoted",
    "outputs": [
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "name": "meetings",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "id",
        "type": "uint256"
      },
      {
        "internalType": "string",
        "name": "title",
        "type": "string"
      },
      {
        "internalType": "uint256",
        "name": "nbrvotes",
        "type": "uint256"
      },
      {
        "internalType": "bool",
        "name": "status",
        "type": "bool"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "owner",
    "outputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "threshold",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "meetingId",
        "type": "uint256"
      }
    ],
    "name": "vote",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
]


let web3; // the web3 instance
let contract; // the contract instance

// Connecting the wallet 
async function connectWallet() {
    if (typeof window.ethereum !== 'undefined') { // Check if MetaMask is installed in the browser
        web3 = new Web3(window.ethereum); // Initialize web3 using MetaMask provider
            await window.ethereum.request({ method: 'eth_requestAccounts' }); // eequest to access to the account from MetaMask
            document.getElementById('connectWalletMessage').style.display = 'none'; // Hide the connecting wallet message 
            document.getElementById('appContent').style.display = 'block';// and show the app content in blocks

            initializeApp(); //will be defiend later to initialize the app: assign contract and lunch buttons
    } else {
        alert('Please install MetaMask!'); // if connexion failed, then alert that MetaMask is not installed
    }
}

// Initializition of the DApp
function initializeApp() {
    contract = new web3.eth.Contract(contractABI, contractAddress);// Create an instance to interact with the smart contract using the deployed adr and the ABI
    // Attach buttons to their functions
    document.getElementById('createMeetingBtn').onclick = createMeeting;
    document.getElementById('voteBtn').onclick = Vote;
    document.getElementById('checkMeetingBtn').onclick = retrieveMeeting;
    document.getElementById('getAllMeetingsBtn').onclick = retrieveAllMeetings;
}

// Function to create a meeting
async function createMeeting() {
    const title = document.getElementById('meetingTitle').value; // Enter the meeting title from the input box

    const accounts = await web3.eth.getAccounts(); // Get the accounts from MetaMask
    
      await contract.methods.createMeeting(title).send({ // Call the createMeeting function in the smart contract that takes the title as a parameter
          from: accounts[0], // Use the first MetaMask account (the owner)
      });

      document.getElementById('statusMessage').innerText = 'Meeting created successfully!';
      
      retrieveAllMeetings(); // Refresh the list of meetings
      refresh(); // Will be defiened later to clear the input fields
  
}

// Function to vote for a meeting 
async function Vote() {
  const meetingId = document.getElementById('meetingIdToVote').value; // Read the meeting ID value from input

  // Get the connected account from MetaMask
  const accounts = await web3.eth.getAccounts(); 
  try {
      // To handke errors correctly
      // Use 'eth_call' to check for any errors before actually sending the transaction.
      await contract.methods.vote(meetingId).call({
          from: accounts[0] 
      });
      // If no errors send the actual transaction to vote for the meeting
      const receipt = await contract.methods.vote(meetingId).send({
          from: accounts[0],
      });

      // If the transaction is successful, show a success message
      document.getElementById('statusMessage').innerText = 'You have voted for a meeting to be scheduled successfully!';
      document.getElementById('statusMessage').classList.remove('error'); // Remove the error class if present
      console.log("Transaction successful:", receipt); // Log the transaction details for debugging
      refresh();
  } catch (error) {
      console.error("Full Error:", error); // Log the full error for debugging purposes
      let errorMessage = 'An unknown error occurred.'; // Default error message
      // Check if the error message contains the word "revert" (which indicates a smart contract issue)
      if (error && error.message) {
          if (error.message.includes("revert")) {
              // Extract the specific reason for the revert 
              errorMessage = extractRevertReason(error.message);
          } else {
              // If no "revert" is found, use the default error message
              errorMessage = error.message;
          }
      }

      // Display the error message to the user in the statusMessage section
      document.getElementById('statusMessage').innerText = 'Error: ' + errorMessage;
      document.getElementById('statusMessage').classList.add('error'); // Add the error class for styling
  }
}

// Function to extract and clean the error message from a smart contract transaction
function extractRevertReason(message) {
    // Define the part of the message that tells us where the actual error starts
    const revertReasonPrefix = "revert "; 
    
    // Find the position where the word "revert" appears in the error message
    const startIndex = message.indexOf(revertReasonPrefix);
    
    // Check if the word "revert" was found in the message
    if (startIndex !== -1) {
        // Extract the part of the message that comes after "revert", which contains the actual error reason
        let cleanMessage = message.slice(startIndex + revertReasonPrefix.length);
        
        // Remove any single or double quotes from the message (these may appear around the error text)
        cleanMessage = cleanMessage.replace(/['"]+/g, '');  // Removes " or ' characters
        
        // Find the position of the first newline character, if it exists, which separates the error from additional details
        const firstNewline = cleanMessage.indexOf("\n");
        
        // Return the cleaned message up to the first newline if it exists, or the full message if no newline is found
        return firstNewline === -1 ? cleanMessage : cleanMessage.slice(0, firstNewline);
    }
    
    // If no "revert" was found in the message, return null (no error reason could be extracted)
    return null;
}

// Function to get the details of a given meeting
async function retrieveMeeting() {
    const meetingId = document.getElementById('meetingIdToCheck').value; //Get the meeting by its ID 
    try {
      const meeting = await contract.methods.getMeeting(meetingId).call();
      const statusText = meeting[3] ? "Confirmed" : "In voting phase"; // Read the meeting status by position

      // Display the meeting details to the user 
      document.getElementById('statusMessage').innerText = 
          `Meeting No. ${meeting[0]} (${meeting[1]}) is currently ${statusText} with ${meeting[2]} votes.`;
                
  } catch (error) {
      console.error("Error retrieving meeting details:", error); // Log the full error

      let errorMessage = 'An unknown error occurred.'; // Default error message

      // Clean up the error message and extract the revert reason
      if (error && error.message) {
          if (error.message.includes("revert")) {
              errorMessage = extractRevertReason(error.message); // Extract the relevant revert reason
          } else {
              errorMessage = error.message; // Use the default error message if no revert is found
          }
      }

      // Display the cleaned error message to the user
      document.getElementById('statusMessage').innerText = 'Error: ' + errorMessage;
  }
}

// Function to wether show the table of all meetings or hide it
function SwitchVisibilityOfMeetings() {
  const meetingsTable = document.getElementById('meetingsTable'); // Get the table element
  
  // Check if the table is hidden or not shown, and if it is, show it
  if (meetingsTable.style.display === 'none' || meetingsTable.style.display === '') {
      meetingsTable.style.display = 'table'; // Make the table visible
      document.getElementById('getAllMeetingsBtn').innerText = 'Hide Existing Meetings'; // Change button text to 'Hide'
  } else {
      meetingsTable.style.display = 'none'; // Hide the table
      document.getElementById('getAllMeetingsBtn').innerText = 'Show All Existing Meetings'; // Change button text to 'Show'
  }
}
// Get all meetings and populating the table with meetings when created
async function retrieveAllMeetings() {
  try {
      const meetings = await contract.methods.getAllMeetings().call();
      const tableBody = document.getElementById('meetingsTableBody');

      // Clear previous content
      tableBody.innerHTML = '';

      // Populate the table with meeting data
      meetings.forEach(meeting => {
          const row = document.createElement('tr');
          const idCell = document.createElement('td');
          const titleCell = document.createElement('td');

          idCell.textContent = meeting.id; // ID No
          titleCell.textContent = meeting.title; // Meeting Title

          row.appendChild(idCell);
          row.appendChild(titleCell);
          tableBody.appendChild(row);
      });

      // Show the table (if hidden) and update the button text
      SwitchVisibilityOfMeetings();
  } catch (error) {
      console.error("Error retrieving all meetings:", error);
      document.getElementById('statusMessage').innerText = 'Error: ' + error.message;
  }
}

// Connect the wallet when the button is clicked
document.getElementById('connectWalletBtn').onclick = connectWallet;

// Bind the "Show All Existing Meetings" button to toggle functionality
document.getElementById('getAllMeetingsBtn').onclick = retrieveAllMeetings;

// Refresh function to clear input fields after the values are entered
function refresh() {
    document.getElementById('meetingTitle').value = '';
    document.getElementById('meetingIdToVote').value = '';
    document.getElementById('meetingIdToCheck').value = '';
    document.getElementById('statusMessage').innerText = '';
}



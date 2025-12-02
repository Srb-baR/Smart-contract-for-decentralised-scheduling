// SPDX-License-Identifier: MIT
pragma solidity ^0.8.2;

contract meeting_scheduling {
    struct Meeting {
        uint256 id; // Unique identifier for the meeting
        string title; // Title of the meeting
        uint256 nbrvotes; // Number of votes received
        bool status; // Status of the meeting: true for confirmed
    }

    // State variables
    Meeting[] public meetings; // Array to store all meetings
    address public owner; // Address of whoever will deploy the contract or vote
    uint256 public threshold; // Threshold for votes to confirm a meeting

    // Mapping to track if an address has voted for a Meeting ID
    mapping(address => mapping(uint256 => bool)) public hasVoted; 

    // Event for error logging (optional)
    event VoteError(string reason);

    // Constructor
    constructor(uint256 _threshold) {
        owner = msg.sender; // Set contract owner
        threshold = _threshold; // Require a minimum of _threshold votes to confirm a meeting
    }

    // Function to create a new meeting
    function createMeeting(string memory _title) public {
        uint256 meetingId = meetings.length; // Unique ID based on array length
        meetings.push(Meeting(meetingId, _title, 0, false)); // Add new meeting
    }

    // Function to vote for a meeting
    function vote(uint256 meetingId) public {
        // Check if the meeting exists
        if (meetingId >= meetings.length) {
            emit VoteError("Meeting does not exist !");
            revert("Meeting does not exist !");
        }

        // Check if the user has already voted for the meeting
        if (hasVoted[msg.sender][meetingId]) {
            emit VoteError("You have already voted for this meeting !");
            revert("You have already voted for this meeting !");
        }

        // Check if the meeting is already confirmed
        if (meetings[meetingId].status) {
            emit VoteError("This meeting has already been confirmed !");
            revert("This meeting has already been confirmed !");
        }

        // Increment the number of votes for the meeting
        meetings[meetingId].nbrvotes += 1; 
        hasVoted[msg.sender][meetingId] = true; // Mark the user as having voted

        // Check if the threshold is reached
        if (meetings[meetingId].nbrvotes >= threshold) {
            meetings[meetingId].status = true; // Confirm the meeting
        }
    }

    // Function to get the meeting details
    function getMeeting(uint256 meetingId) public view returns (uint256, string memory, uint256, bool) {
        require(meetingId < meetings.length, "Meeting does not exist !"); // Check if meeting exists

        Meeting memory meeting = meetings[meetingId];
        return (meeting.id, meeting.title, meeting.nbrvotes, meeting.status);
    }

    // Function to get a list of all existing meetings
    function getAllMeetings() public view returns (Meeting[] memory) {
        return meetings; // Returns the array of meetings
    }
}

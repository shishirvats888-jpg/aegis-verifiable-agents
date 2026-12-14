// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract AegisAgentSecurityPassport {
    struct Passport {
        string t3AgentDid;
        bytes32 didHash;
        bytes32 enclavePcr0;
        uint8 benchmarkScore;
        uint64 issuedAt;
        bool active;
    }

    address public owner;
    address public enclaveAttestor;
    uint256 public totalPassportsIssued;
    mapping(address => Passport) public passports;
    mapping(bytes32 => address) public didHashToAccount;

    event PassportIssued(address indexed account, string t3AgentDid, bytes32 indexed didHash, uint8 score);
    event PassportRevoked(address indexed account, bytes32 indexed didHash);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    constructor(address _enclaveAttestor) {
        owner = msg.sender;
        enclaveAttestor = _enclaveAttestor;
    }

    function issuePassport(address account, string calldata t3AgentDid, bytes32 enclavePcr0, uint8 benchmarkScore) external {
        require(account != address(0), "Zero account");
        require(bytes(t3AgentDid).length > 8, "Invalid T3N DID");
        require(benchmarkScore == 50, "Must pass all 50 adversarial vectors");

        bytes32 dHash = keccak256(abi.encodePacked(t3AgentDid));
        require(didHashToAccount[dHash] == address(0), "T3N DID already bound");
        require(!passports[account].active, "Account already has active passport");

        passports[account] = Passport(t3AgentDid, dHash, enclavePcr0, benchmarkScore, uint64(block.timestamp), true);
        didHashToAccount[dHash] = account;
        totalPassportsIssued += 1;

        emit PassportIssued(account, t3AgentDid, dHash, benchmarkScore);
    }

    function isPassportValid(address account) external view returns (bool) {
        Passport memory p = passports[account];
        return p.active && p.benchmarkScore == 50 && p.didHash != bytes32(0);
    }

    function revokePassport(address account) external onlyOwner {
        Passport storage p = passports[account];
        require(p.active, "No active passport");
        p.active = false;
        emit PassportRevoked(account, p.didHash);
    }
}

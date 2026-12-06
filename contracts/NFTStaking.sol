// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/IERC721.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract NFTStaking is Ownable, ReentrancyGuard {
    IERC721 public nft;
    IERC20 public rewardToken;

    uint256 public rewardRate = 1 ether; 
    uint256 public constant REWARD_PRECISION = 1e18;

    struct StakeInfo {
        uint256 tokenId;
        uint256 stakedAt;
    }

    mapping(address => StakeInfo[]) public stakes;
    mapping(uint256 => address) public tokenOwner;

    event Staked(address indexed user, uint256 tokenId);
    event Unstaked(address indexed user, uint256 tokenId, uint256 reward);

    constructor(address _nft, address _rewardToken) Ownable(msg.sender) {
        nft = IERC721(_nft);
        rewardToken = IERC20(_rewardToken);
    }

    function stake(uint256 tokenId) external nonReentrant {
        require(nft.ownerOf(tokenId) == msg.sender, "Not owner");
        require(tokenOwner[tokenId] == address(0), "Already staked");

        nft.transferFrom(msg.sender, address(this), tokenId);
        tokenOwner[tokenId] = msg.sender;
        stakes[msg.sender].push(StakeInfo(tokenId, block.timestamp));

        emit Staked(msg.sender, tokenId);
    }

    function unstake(uint256 tokenId) external nonReentrant {
        require(tokenOwner[tokenId] == msg.sender, "Not staker");
        StakeInfo[] storage userStakes = stakes[msg.sender];

        uint256 idx = type(uint256).max;
        uint256 stakedAt;
        for (uint256 i = 0; i < userStakes.length; i++) {
            if (userStakes[i].tokenId == tokenId) {
                idx = i;
                stakedAt = userStakes[i].stakedAt;
                break;
            }
        }
        require(idx != type(uint256).max, "Not found");

        uint256 reward = ((block.timestamp - stakedAt) * rewardRate) / REWARD_PRECISION;

        userStakes[idx] = userStakes[userStakes.length - 1];
        userStakes.pop();
        delete tokenOwner[tokenId];

        nft.transferFrom(address(this), msg.sender, tokenId);
        if (reward > 0) rewardToken.transfer(msg.sender, reward);

        emit Unstaked(msg.sender, tokenId, reward);
    }

    function setRewardRate(uint256 _rate) external onlyOwner {
        rewardRate = _rate;
    }

    function pendingReward(address user, uint256 tokenId) public view returns (uint256) {
        StakeInfo[] memory userStakes = stakes[user];
        for (uint256 i = 0; i < userStakes.length; i++) {
            if (userStakes[i].tokenId == tokenId) {
                return ((block.timestamp - userStakes[i].stakedAt) * rewardRate) / REWARD_PRECISION;
            }
        }
        return 0;
    }
}
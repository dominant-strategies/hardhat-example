// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {Strings} from "@openzeppelin/contracts/utils/Strings.sol";

/// @notice Collection with a fixed maximum size. Only the owner can mint. Token IDs start at 1.
contract TestERC721 is ERC721, Ownable {
    using Strings for uint256;

    error MaxTokensReached(uint256 maxTokens);

    uint256 public immutable maxTokens;
    uint256 public totalMinted;
    string private _baseTokenURI;

    constructor(string memory name_, string memory symbol_, string memory baseTokenURI, uint256 maxTokens_)
        ERC721(name_, symbol_)
        Ownable(msg.sender)
    {
        _baseTokenURI = baseTokenURI;
        maxTokens = maxTokens_;
    }

    function mint(address to) external onlyOwner returns (uint256 tokenId) {
        if (totalMinted == maxTokens) revert MaxTokensReached(maxTokens);
        tokenId = ++totalMinted;
        _safeMint(to, tokenId);
    }

    /// @notice Returns the base URI, the token ID, and ".json".
    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        _requireOwned(tokenId);
        return string.concat(_baseTokenURI, tokenId.toString(), ".json");
    }
}

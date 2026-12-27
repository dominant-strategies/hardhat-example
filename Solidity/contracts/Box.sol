// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {ERC1967Proxy} from "@openzeppelin/contracts/proxy/ERC1967/ERC1967Proxy.sol";
import {Initializable} from "@openzeppelin/contracts/proxy/utils/Initializable.sol";
import {UUPSUpgradeable} from "@openzeppelin/contracts/proxy/utils/UUPSUpgradeable.sol";

/// @notice Upgradeable example. Do not reorder or remove state variables in a new version.
contract Box is Initializable, UUPSUpgradeable {
    error NotOwner(address caller);

    event ValueChanged(uint256 newValue);

    address public owner;
    uint256 private _value;

    /// @dev Prevents direct initialization of the implementation contract.
    constructor() {
        _disableInitializers();
    }

    function initialize(address owner_, uint256 value) external initializer {
        owner = owner_;
        _store(value);
    }

    function retrieve() external view returns (uint256) {
        return _value;
    }

    function store(uint256 value) external {
        _store(value);
    }

    function _store(uint256 value) private {
        _value = value;
        emit ValueChanged(value);
    }

    function _authorizeUpgrade(address) internal view override {
        if (msg.sender != owner) revert NotOwner(msg.sender);
    }
}

contract BoxProxy is ERC1967Proxy {
    constructor(address implementation, bytes memory data) ERC1967Proxy(implementation, data) {}
}

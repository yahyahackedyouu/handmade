// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/// @title HANDMADE ($HANDMADE)
/// @notice Fixed-supply, ownerless ERC-20 for the HANDMADE human-made culture coin.
/// @dev Deliberately boring. No owner, mint, pause, blacklist, transfer tax, upgrade or hook.
///      The entire 1,000,000,000 supply is minted once to the recipient in the constructor.
contract HandmadeToken is ERC20 {
    /// @notice Hard cap, fixed at construction. 1 billion tokens, 18 decimals.
    uint256 public constant MAX_SUPPLY = 1_000_000_000 ether;

    error ZeroRecipient();

    constructor(address recipient) ERC20("HANDMADE", "HANDMADE") {
        if (recipient == address(0)) revert ZeroRecipient();
        _mint(recipient, MAX_SUPPLY);
    }
}

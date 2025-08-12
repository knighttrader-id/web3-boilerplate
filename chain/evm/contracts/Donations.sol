// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Donations {
    event Donated(address indexed donor, uint256 amount);
    function donate() external payable {
        require(msg.value > 0, "Must send native token");
        emit Donated(msg.sender, msg.value);
    }
    function getBalance() public view returns (uint256) {
        return address(this).balance;
    }
}

// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract StudentRegistryV2 {
    address public owner;

    struct Student {
        string name;
        uint age;
        bool isRegistered;
    }

    mapping(address => Student) private students;

    event StudentRegistered(address indexed user, string name, uint age);

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Only the owner can register students");
        _;
    }

    function registerStudent(address user, string memory name, uint age) public onlyOwner {
        students[user] = Student(name, age, true);
        emit StudentRegistered(user, name, age);
    }

    function getStudent(address user) public view returns (string memory, uint, bool) {
        Student storage student = students[user];
        return (student.name, student.age, student.isRegistered);
    }

    function isStudentRegistered(address user) public view returns (bool) {
        return students[user].isRegistered;
    }
}

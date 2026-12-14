import employee from "./data.js"

// function 1:- Get all Employees details

let getAllEmployees = () =>{
    employee.forEach((value)=>{
        let employeeDetails = `Employee ID : ${value.employeeID}, Name : ${value.name}, Department : ${value.department}, Basic Salary : ${value.basicSalary}, Experience : ${value.experience}`;

        console.log("employeeDetails");
    });
};
getAllEmployees();
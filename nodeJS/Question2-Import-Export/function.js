import employee from "./data.js"

// function 1:- Get all Employees details

let getAllEmployees = () =>{
    employee.forEach((value)=>{
        let employeeDetails = `Employee ID : ${value.employeeID}, Name : ${value.name}, Department : ${value.department}, Basic Salary : ${value.basicSalary}, Experience : ${value.experience}`;

        console.log("employeeDetails");
    });
};
// getAllEmployees();

// function 2:- get Employees by Department

let getEmployeesByDepartment = () =>{
    employee.filter((value) =>{
        if(value.department === "IT" || value.department === "Sales" || value.department === "HR" || value.department === "Desgin" || value.department === "Production"){
            console.log(`${value.name} Belongs to ${value.department} Department`);
        }
        // I want to segrigate all persons by department. For example if it's HR there should be all HR
    })
};
 

getEmployeesByDepartment()


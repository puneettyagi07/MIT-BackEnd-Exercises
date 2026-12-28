import employee from "./data.js"

// Function 1:- Get all Employees details

let getAllEmployees = () =>{
    employee.forEach((value)=>{
        let employeeDetails = `Employee ID : ${value.employeeID}, Name : ${value.name}, Department : ${value.department}, Basic Salary : ${value.basicSalary}, Experience : ${value.experience}`;

        console.log(employeeDetails);
    });
};
// getAllEmployees();

// Function 2:- Get Employees by Department

let getEmployeesByDepartment = () =>{
    employee.filter((value) =>{
        if(value.department === "IT" || value.department === "Sales" || value.department === "HR" || value.department === "Desgin" || value.department === "Production"){
            console.log(`${value.name} Belongs to ${value.department} Department`);
        } // I want to segrigate all persons by department. For example if it's HR there should be all HR
    })
};
// getEmployeesByDepartment()

// Function 3:- Calculate Bonus of All Employee's  (a) Less than 2 year's : 5% of Basic Salary (b) 2 to 5 year's : 10% of Basic Salary  (c) More than 5 year's : 15% of Baasic Salary

let calculateBonus = () => {
    employee.forEach((value) => {
        if(value.experience < 2){
          console.log(value.basicSalary / 100 * 5);
        }
        else if(value.experience >= 2 && value.experience <= 5){
            console.log(value.basicSalary / 100 * 10);
        }
        else if(value.experience > 5){
            console.log(value.basicSalary / 100 * 15);
        }
        else {
            console.log("Invalid Input");
        }
    })
};
calculateBonus();


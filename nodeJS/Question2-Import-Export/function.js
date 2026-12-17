import studentsData from './data.js';

// Function 1:- Get All Students Details
// method 1 :- 
export let getAllStudents = () =>{
   studentsData.forEach((value)=>{
        let Student = `Name: ${value.Name}, RollNo : ${value.RollNumber}, Marks : ${value.Marks}`;
        console.log(Student);
       });
    };

// method 2 :- directly write  return studentsData (This will directly return the array);
    // export function getAllStudents (){
    //     return studentsData;
    // }
// getAllStudents();

// Fucntion 2:- Get Passed Students Details
//Method 1:-
    export let getPassedStudents = () =>{
    studentsData.filter((value) =>{
        // value.Marks >= 40 ? console.log(value.Name) : console.log("fail") ; //Find what should i write in place of else if there are no value to give in ternary operators.
        if(value.Marks >=40){
            console.log(value.Name)
        }
    });
};

// method 2:- short Inline Method.
// export function getPassedStudents() {
//     return studentsData.filter(value => value.Marks >= 40);
// }
// getPassedStudents();

// Fucntion 3:- Get Failed Students Details
// Method 1:-
        export let getFailedStudents = () =>{
        studentsData.filter((value) =>{
        // value.Marks < 40 ? console.log(value.Name) : false ; //Find what should i write in place of else if there are no value to give in ternary operators.
        if(value.Marks <= 40){
                console.log(value.Name);
            }
        });
    };
// Method 2:- Short In-Line 
// export function getFailedStudents(){
//     return studentsData.filter(value => value.marks < 40);
// }
// getFailedStudents();

// Function 4 :- Get Average Marks of Students
// method 1:-
export let getAverageMarks = () => {
    let totalMarks = studentsData.reduce((sum, currentValue) => {
        return sum + currentValue.Marks;
    }, 0);
    let average = totalMarks / studentsData.length;
    console.log(average); // Output: 74.8
    return average;
};

// method 2:-
// export function getAverageMarks (){
//     let total = studentsData.reduce((sum, currentValue) => sum + currentValue.Marks,0);
//     return total / studentsData.length;
// } 

// getAverageMarks();


// Function 5:- Get the Topper Student
// Method 1:- 
export let getTopper = () => {
   console.log(studentsData.reduce((topper, currentValue) => {
        return currentValue.Marks > topper.Marks ? currentValue : topper;
    }))
};


// Method 2:-
// export function getTopper () {
//     return studentsData.reduce((topper, currentValue) =>{
//         return studentsData.Marks > topper.Marks ? student:topper;
//     });
// };

// getTopper();
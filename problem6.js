/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here

i = 1
Salary = 0

while(i<=experience){
    Salary = startingSalary * 5/100
    startingSalary = Salary + startingSalary
    i = i + 1
}
console.log(startingSalary.toFixed(2))
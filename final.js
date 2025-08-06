/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here

var asset_divide_result = area/2

console.log(asset_divide_result)


/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here

if (money >= 25000 ){
    console.log('Laptop')
}
else if(money >= 10000 && money < 25000){
    console.log('Cycle')
}
else{
    console.log('Chocolate')
}


/** Problem -03 ( Medicine Planner ) */
var lastDay = 6 ;
//write your code here

var Day = 1

while(Day<=lastDay){
    if(Day%3==0){
        console.log(Day,'- medicine')
    }
    else{
        console.log(Day,'- rest')
    }
    Day = Day + 1
}


/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here

name = fileName.split('.')

if(name[1]=='pdf' || name[1]=='docx' ){
    console.log('Store')
}
else{
    if(name[0][0]=='#'){
        console.log('Store')
    }
    else{
        console.log('Delete')
    }
}


/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse"  };
//write your code here

var email_result = student.name + student.roll + '.' + student.department + '@ph.ac.bd'

console.log(email_result)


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
// Question 1
let grade=parseInt(prompt("enter an number"));
let grades;
switch(true){
    case (grade>0 && grade<=10):
           grades="E";
           break;
           case (grade>10 && grade<=20):
           grades="D";
           break;
           case (grade>20 && grade<=30):
           grades="C";
           break;
           case (grade>30 && grade<=40):
           grades="B";
           break;
           case (grade>40 && grade<=50):
           grades="A";
           break;
           default:
           grades="F";
           break;
          

        }

console.log(grades);

//Question 2
let ch = 'E';

if (ch === 'P' || ch === 'p') {
    console.log("PrepBytes");
}
else if (ch === 'Z' || ch === 'z'){ 
    console.log("Zenith");
}
else if (ch === 'E' || ch === 'e') {
    console.log("Expert Coder");
}
else if (ch === 'D' || ch === 'd'){

console.log("Data Structure");
}

//Question 3

let a=2;
let b=5;
let c=4;
if(a===b && b===c && c===a){
    console.log("-1");
}
else if(a>=b ||a >=c){
    console.log(a);
}
else  if(b>=c|| b>=a){
    console.log(b);
}
else{
    console.log(c);
}

//Question 4
let x=2;
let y=9;
let z=23;
if(x<=y && x>=z || x>=y && x<=z ){
    console.log(x);
}
else if(y<=x&& y>=z|| y>=x && y<=z  ){
    console.log(y);

}
else{
    console.log(z);
}

//Question 5
let A=60;
let B=100;
let C=20; 
if(A>90 || B>90 || C>90){
    console.log("Obtuse");

}
else{
    console.log("Acute")
}











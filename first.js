//BASIC JAVASCRIPT
// {
//     let a = 5;
//     a=11;
//     console.log(a);
// }
// {
//     let a = 10;
//     a= 12;
//     console.log(a);
// }

// const profile = {
//     name:"ritesh belure",  /* [ string]*/
//     isFollow : true,
//     followers: "108k",
//     following: 98,
//     post: 688,
//     bio: "my self is ritesh belure , i am B.E student with IT department" };
// console.log(typeof profile["isFollow"]);
// console.log(typeof profile["post"]);
// console.log(typeof profile["bio"]);



// ARITHAMATIC OPERATOR

// let a =5;
// let b= 6;
// let c= b-a;
// console.log("a+b=",a+b,",b-a=",c);
// console.log("b%a=",b%a);
// console.log("a%b=",a%b);
// console.log("a**b=",a**b) /*5 to the power 6 is equal to 15625*/

// UNARY OPERATOR

// let a =5;
// let b= 6;
// console.log("a=",a,"b=",b);
// console.log("post");

// console.log("a++1",a++);
// console.log("b--1",b--);

// console.log("a++2",a);
// console.log("b--2",b);

// console.log("pre");

// console.log("++a1",++a);
// console.log("++a2",a);
// console.log("--b1",--b);
// console.log("--b2",b);


// ASSIGNMENT OPERATOR

let a =5;
console.log("a=",a);
// a+= 1;
// console.log("a+=1",a);
// console.log("a=",a);
// a-=1;
// console.log("a-=1",a);
// console.log("a=",a);
// a*=2;
// console.log("a*=2",a);
// console.log("a=",a);
// a%=4;
// console.log("a%=4",a);
// console.log("a=",a);
// a**=5;
// console.log("a**=5",a);
// console.log("a=",a);



// COMPARISON OPERATOR


//.........
//........
//.......

//LOGICAL OPERATOR

// let a =5;
// let b= 6;
// console.log("a=",a,"b=",b);
// let cond1=a<b;
// let cond2 = b===6;
// let cond3 = a===b;

// console.log(cond1 && cond2);
// console.log(cond1 && cond3);
// console.log(cond1 || cond3);
// console.log(cond1 && !cond3);
// console.log(!cond1 && cond3);

/*CONDITIONAL STATEMENT*/
//CODE1
// let mode = "light";
// let color;

// if (mode === "dark") {
//     color= "black";
// }

// if (mode === "light") {
//     color = "white";
// }
// console.log(color);

//CODE2
// let mode="light";
// let color;

// if (mode=== "dark") {
//     color="black";
// }
// else {
//     color="whiteshade";
// }
// console.log(color);

//CODE3
// let age = 15;

// if (age>=18) {
//     console.log("vote");
// }
// else {
//     console.log("not vote");
// }

//ODD AND EVEN FINDING

// let a=87;
// console.log(a)
// if (a%2===0) {
//     console.log("even");
// }
// else {
//     console.log("odd");
// }

//CODE1
// console.log("conde1");
// let mode ="dark";
// let color;
// console.log("mode",mode);
// if ( mode === "dark") {
//     color = "black";
// }

// else if (mode ==="blue") {
//     color = "blue";
// }

// else if ( mode === "pink") {
//     color= " pink";
// }
// else {
//     color = "white";
// }

// console.log("color",color);

//CODE2
// console.log("code2");
// let mode="blue";
// let color;
// console.log("mode=",mode);
// if ( mode === "dark") {
//     color = "black";
// }

// else if (mode ==="blue") {
//     color = "blue";
// }

// else if ( mode === "pink") {
//     color= " pink";
// }
// else {
//     color = "white";
// }
// console.log("color=",color);

//CODE3
// console.log("CODE3");
// let mode ="green";
// let color;
// console.log("mode=",mode);
// if ( mode === "dark") {
//     color = "black";
// }

// else if (mode ==="blue") {
//     color = "blue";
// }

// else if ( mode === "pink") {
//     color= " pink";
// }
// else {
//     color = "white";
// }
// console.log("color=",color);


/* TERNERY OPERATOR*/
//CODE1
// let age =19;
// console.log("age is",age);
// let result = age>=18 ? "adult" : "not adult";
// console.log("he is a",result,"guy");

//CODE2
// let age =18;
// let result = age>=18 ? console.log("adult") : console.log("not adult");


//SWITCH STATEMENT
// const foo= 2;
// console.log(foo);
// switch (foo) {
//     case -1:
//         console.log("negativ 1");
//         break;
//     case 0:
//         console.log(0);
//     case 1:
//         console.log(1);
//         break;
//     case 2:
//         console.log(2);
//         break;
//     default:
//         console.log("default");
// }


// PROMPT AND ALERT 

//QUE2
// let grade= 45;

// if (grade>=80) {
//     console.log(" grade is A");
// }
// else if ( 79>=grade && grade>=70) {
//     console.log("grade is B");
// }
// else if ( 69>=grade && grade>=60) {
//     console.log("grade is C");
// }
// else if (59>=grade && grade>=50) {
//     console.log("grade is D");
// }
// else {
//     console.log("grade  is F");
// }

//WHILE LOOP
//CODE1
// let n = 0;
//  while (n<3) {
//     n++;
//  }
//  console.log(n);

//CODE2
// let n= prompt("enter 10 digit number");
// n= Number.parseInt(n)
// console.log(n)

// let i = 999999999;
// while (i>n) {
//     console.log(n);
//     n= prompt("enter number once again");
// }

//CODE3
// let n = prompt("entee a number");
// n =Number.parseInt(n)

// let i=999999999;
// do{ 
//     let n = prompt("entee a number");
//     n =Number.parseInt(n)
//     console.log(n);
// } while (i>n) {
//     n=prompt("enter a number");
// }

// LOOPS 

//FOR LOOP 
//Calculate sum of 1 to 5 
// let sum = 0;
// for ( let i=1; i <= 5; i++ ) {
//     sum=sum+i;
//     //console.log("sum=",sum); // [ print sum of one by one ]
// }
//  console.log("sum=",sum);  //[print final output]

// HOW THE VAR IS WORK 

// CODE 1

//  for ( let i=1; i <= 5; i++ ) {
//     console.log("i=",i);
//     let r=i;
//  }
// console.log("final i=",r);  /* [ in this case "i " variable is only work in for loop and give the error , we want to define new same variable to excute final i] */

//CODE2 
// for ( var i=1; i<=5; i++ ) {
//     console.log("i=",i);
// }
// console.log("final i=",i);

//FOR-OF LOOP /* [ use to display the iterater, apply on only string and array] */
//  let str = "JavaScript";
//  let size = 0;
//  for (let i of str) {
//     console.log ( "i=",i);
//     size++;
//     // console.log("str size=",size);
//  }
//  console.log("str size=",size);

// FOR-IN LOOP
// [apply on object, array]
// let student = {
//     name : "ritesh", /*[ this is a key : value pair] */
//     age : " 20",
//     cgpa : "8.05",
//     isPass : true,
// };
//  for ( let i in student) {
//     console.log("key=",i,"valaue=", student[i]);
//  }

// QUE1 
// WRITE A EVEN NUMBER FROM 1 TO 100.

// let i=0;
// while ( i<=100 ) {
//     //console.log(" even i=",i);
//     if (i%2===0){
//         console.log("even i=",i)
//     }
//     i++;
//     // console.log(" even i=",i);
// }
// console.log(" even i=",i);

// for ( let num=0; num<=100 ; num++) {
//     if (num%2===0) {
//         console.log("num=",num);
//     }
// }


// for ( let num=0; num<=100 ; num++) {
//     if (num%2!==0) {
//         console.log("num=",num);
//     }
// }



// let gameNum = 25;
// let userNum = prompt("guess the number : ");

//  while ( userNum !=  gameNum) {
//     userNum = prompt (" u enter wrong number , try again");
//  }
//  console.log(" congrachulation u enter right number ");


//STRINGS

// let str = "ritesh";

// console.log(str.length);
// console.log(str[1]);   

//TEMPLATE STRING

// let obj = {
//     Name : "ritesh",
//     Salary : 100,
// };

// let output = `mr name is ${Name} i got salary ${Salary} rupees`; //[ ${expression} = this are placeholder]
 
// console.log(output);

// console.log("Next\nLine");
// console.log("this is \t tap");

// let str = "hellobuddy";
// let str2 ="WhatsaApp";
// newStr = str.toUpperCase();
// console.log(newStr);
//  console.log(str.toUpperCase());
// console.log(newStr);
// console.log(str.toLowerCase());
// console.log(str.trim()); // [to remove whitespace from stating and ending]
// console.log(str.slice(1:3));
// console.log(str.concat(str2)); //another form str = str1 + str2 then print the string



// let str = "hellobuddy";
// console.log(str.replace("h","y"));
// console.log(str.replace("l","y"));
// console.log(str.charAt(4));

// newStr = str.replace("h","r");

//QUES 
// CREATE A USERNAME BY THE NAME

// let Name = prompt("Fullname");
// let userName = "@" + Name + Name.length;
// console.log(userName);
// alert(userName);


//ARRAYS
// let marks = [79,82,53,58,84];
// console.log(marks);
// console.log(marks.length);
// console.log(typeof marks);
// console.log(marks[1],marks[3]);

//[we can change the value of array ]
// console.log(marks[1]=97);
// console.log(marks);

//LOOP FOR ARRAY

// let heros = ["Elon","Mark","Sundar","Satya Nadella"];
// for ( let idx=0; idx<heros.length; idx++) {
//     console.log(heros[idx]);
// }

// let cities =["pune","mumbai","sambhajinagar","latur","solapur"];
//  for (let city of cities) {
//     console.log(city.toUpperCase());
//  }

//QUES 
//FIND AVERAGE MARK OF THE ENTIRE CLASS

// let students = [85,97,44,37,76,60];
// // console.log(students.length);
// // for (let i=0 ;i<students.length ; i++);{
//     sumOfStudent = students[0]+students[1]+students[2]+students[3]+students[4]+students[5]; 
// // }
// console.log("sumOfStudent=",sumOfStudent);
// avg = sumOfStudent/students.length;
// console.log("average of student=",avg);

// let students = [85,97,44,37,76,60];
// let sum =0;
// for (let val of students) {
//     sum += val;
//     console.log(sum);
// }
// console.log("sum=",sum);
// console.log("average=",sum/students.length);

//QUES
//ALL ITEM HAVE 10% OFF ON THEM . CHANGE ARRAY AFTER THEN APPLYING OFFER.

// let item = [250,645,300,900,50];
// let i=0;
// for (let val of item) {
//     console.log("value of item is",i,"price of",val);
//     let offer = val/10;
//     item[i]=item[i]-offer;
//     console.log(`val of item ${i} with offer is ${item[i]}`);
//     i++;
// }
// console.log(item);


// let item = [250,645,300,900,50];
// for (let i=0; i<item.length;i++) {
//     let offer = item[i]/10;
//     item[i] -= offer;
// }
// console.log(item);


// let foodItem =["potato","apple","litchi","tomato"];


// addedlist= foodItem.push("stwabery","mango"); //[add at last]
// console.log(foodItem);
// console.log(addedlist);
// removelist=foodItem.pop(); //[remove last one index character]
// console.log(removelist);
// console.log(foodItem.toString()); //[convert array to string]


// let heros = ["ironMan","thor","hulk","gulshanKumar"];
// let realHeros =["sundarPichai","markZugarber","deepinderGoyzl","satyaNadella","billGate"];
// let overAllHeros = heros.concat(realHeros); //[add teo string]
// console.log(overAllHeros);
// overAllHeros.unshift("antman"); //[add at starting ]
// let val =overAllHeros.shift(); //[delete at starting]
// console.log("delete value=",val);
//console.log(OverAllHeros.slice(1,3)); //[get some particular part of array]
//[splice(startIdx,delCount,newEl1....)]


//QUES
// companies =["bloomberg","Microsoft","Uber","Google","IBM","Netflix"];
// companies.shift();
// companies.splice(1,1,"Ola");
// companies.push("Amazon");
// console.log(companies);

//LECCTURE 5
//STEP1
//FUNCTIONS
//FUNCTION DEFINITION 
// function functionName() {
//     //do some work
// }
//STEP2
// FUNCTION CALL
// functionName();


//EXAMPLE1
// function myfunction() {
//     console.log("name is ritesh");
//     console.log("suranme is belure");
//     console.log("i am a web developer");
// }
// myfunction();

//EXAMPLE2
// function sum(a,b) {
//     console.log("sum of two number is ",a+b);
//     console.log("multipllication os two number",a*b);
// }
// sum(5,6);
// function average(a,b,c) {
//     sum=a+b+c;
//     console.log("averge of three number is",sum/3);
// }
// average(2,3,4);


//EXAMPLE3
// function num(a,b) {
//     sum = a+b;
//     return sum;
// }

// let add1=num(4,1);
// console.log("add numbers",sum);

// num(4,2);
// console.log("add number 2",sum);
// console.log("add number 3",add1);

//ARREOW FUNCTION
//EX1
// const sum = (a,b) => {
//     s=a+b;
//     return s;

// }

// let v =sum(8,6);
// console.log(v);

//EX2
// const arrowMul = (a,b) => {
//     console.log(a*b);
// }

// arrowMul(3,3);

//QUE1
// COUNT A VOWEL IN A STRING .
//TYPE1 SOLUTION
// function countVowels(str) {
//     let count = 0;
//     for (let char of str) {
//         if (char === "a" || char ==="e" || char === "i" || char === "o" || char === "u" ) {
//             count++;
//         };
//     }
//     console.log("count",count);
// }
// countVowels("ritesh belure");

//TYPE 2 SOLUTION
// let countVowels = (str) => {
//     let count = 0;
//     for ( let char of str) {
//         if ( char === " a" || char === "e" || char ==="i" || char ==="o" || char ==="u")    {
//             count++;
//         };
//     };
//     return count;
// }
//  let vowel= countVowels("ritesh belure");
//  console.log("count",vowel);

//TYPE 2 SUBTYPE 1 SOLUTION
// let countVowels = (str) => {
//     let count = 0;
//     for ( let char of str) {
//         if ( char === " a" || char === "e" || char ==="i" || char ==="o" || char ==="u")    {
//             count++;
//         };
//     };
//     console.log("count",count);
// }
// countVowels("ritesh belure"); //[this is a function call]
 
//FOREACH LOOP IN ARRAY
//TYPE1
// let arr = [1,2,4,5,6];

// arr.forEach(function printVal(val) {
//     console.log(val);
// })

//TYPE2
//EX1
// let arr = [1,2,4,5,6];
//  arr.forEach((val) => {
//     console.log(val);
//  });

//EX2
//  let arr = ["ritesh","aniket","shravani"];
//  arr.forEach((val) => {
//     console.log(val.toUpperCase());
//  });

//EX3
//  let arr = ["ritesh","aniket","shravani"];
//  arr.forEach((val,idx,arr) => {
//     console.log(val.toUpperCase(),idx,arr);
//  });


//QUES

// let array = [1,2,3,4,5];
// array.forEach((val) =>{
//     val1=val*val;
//     console.log(`square of number ${val} is ${val1}.`);
// });

//MAP MAETHOD IN ARRAY
//EX1
// let array = [22,44,55];
// array.map((val,idx) => {
//     console.log(`value of index ${idx} is ${val}.`);
// });

//EX2
// let array = [22,44,55];
// array.map((val,idx) => {
//     console.log("value of index",idx,"is",val,".");
// });

//EX3
// let array = [2,4,6,8,22,44,55];
// console.log("array",array);
// array.map((val,idx) => {
//     val1 = val**2
//     // console.log("array",array);
//     console.log(`saquare of number of  index ${idx} is ${val1}.`);
// });

//EX4
// 
// let array = [2,4,6,8,22,44,55];
// let newArray = array.map((val) => {
//     val1 = val**2;
//     return val1;
// });
// console.log("new array",newArray);

//FILER METHOD IN ARRAY
//EX1
// let arr = [2,4,5,6,7];

// let evenArray = arr.filter((val) => {
//     return val % 2 === 0;
// })
// console.log(evenArray);

//REDUCE METHOD IN ARRAY
//EX1

// const array = [3,2,5,6,4];
// const initial = 0;

// const sumInitial = array.reduce ((accumulator, currentvalue) => 
//     accumulator + currentvalue, initial,
// );
// console.log(sumInitial);


//EX2
// let array =[2,4,5,6];
// const sum = array.reduce((result,current) => {
//     return result + current;
// });
// console.log(sum);

//EX3
// let array =[2,4,8,5,6];
// const large = array.reduce((prev,curr) => {
//     return prev > curr ? prev : curr ;
// });
// console.log(large);

//QUES 1
// let array = [28,96,38,93,63,90];
// let toppers = array.filter((val) => {
//    val1 = val > 90 || val === 90;
//    return val1;
// });
// console.log(toppers);

//QUES2
// let n = prompt("enter a number :");
// let arr = [];
//  for (let i=1;i<= n; i++) {
//     arr[i-1] = i;
// }
// console.log(arr);

// let sum =arr.reduce((prev,curr) => {
//     return prev + curr ;
// });
// console.log(sum);
// let pro=arr.reduce((prev,curr) => {
//     return prev * curr ;
// });
// console.log(pro);

//  LECTURE6
//DOM- DOCUMENT OBJECT MODEL | PART 1
//DOM MANIPULATION

// GET ELEMENT BY ID
// let heading=document.getElementById("myID");
// console.dir(heading);
// console.log(heading);

// GET ELELMENT BY CLASS NAME
// let para = document.getElementsByClassName("myClass");
// console.dir(para);
// console.log(para);

//GET ELEMENT BY TAG NAME
// let para = document.getElementsByTagName("p");
// console.dir(para);
// console.log(p);

//QUERY SELECTOR
// let firstEl =document.querySelector("p"); //1st elelment
// console.dir(firstEl);

// let allEl = document.querySelectorAll("p"); //all elelment
// console.dir(allEl);

// let firstEl =document.querySelector(".myClass"); //1st elelment
// console.dir(firstEl);

// let allEl = document.querySelectorAll(".myClass"); //all elelment
// console.dir(allEl);

//FOR PRINT THE TAG NAME 
//EX1 we write the such as 
// console.log(variablename.tagName);

//EX2
// let firstEl =document.querySelector(".myClass"); //1st elelment
// console.dir(firstEl);
//  console.log(firstEl);
//  console.log(firstEl.tagName);


// CHILDREN PROPERTY
// console.log(document.querySelector("div").children);


//INNERTEXT PROPERTY
// let div =document.querySelector("div");
// console.dir(div);
// console.dir(div.innerText);
// console.dir(div.innerText = "ABCD");

//INNERHTML PROPERTY
// let div =document.querySelector("div");
// console.log(div.innerHTML);
// console.log(div.innerHTML ="<div> inner div </div>");


//SECTION2
// let heading = document.querySelector("h1");
// console.log(heading.innerText = "New heading");

// let list = document.querySelector("ul");
// console.log(list.innerText="No fruit");

//QUES1

// let heading2 = document.querySelector("h2");
// heading2.innerText = heading2.innerText + " from apna college students" ;
// console.log(heading2.innerText);


//QUES2

// let divs = document.querySelectorAll(".box");
// divs[0].innerText = "new div 1";
// divs[1].innerText = "new div 2";
// divs[2].innerText = "new div 3";

// let divs = document.querySelectorAll(".box");
// let idx = 1;
// for (div of divs)  {
//     div.innerText =`new unique value ${idx}`;
//     idx++;
// }


//LECTURE 7 : DOM (PART2) 

// let div = document.querySelector("div");
// console.log(div);

// let id = div.getAttribute("id");
// console.log(id);

// let name = div.getAttribute("name");
// console.log(name);

// TO GET CHANGE ATTRIBUTE NAME
// let div = document.querySelector("div");
// console.log(div.setAttribute("class","abcd" ))
// console.log(div);

//CHANGE THE STYLE 
// let div = document.querySelector("div");
// div.style.backgroundColor = "green";
// div.style.fontSize = " 26px";
// div.style.color ="white";

//QUES1
//CREATE BUTTON WITHOUT USING HTML 
// let newbtn = document.createElement("button");
// newbtn.innerText = " click me!";

// newbtn.style.backgroundColor ="red";
// newbtn.style.color ="white";

// document.querySelector("body").prepend(newbtn);

//QUE2
// let para = document.querySelector("p");
// para.getAttribute("class");
// // para.setAttribute("class","newClass");
// para.classList.add("newClass");

//LECTURE 8 EVENTS

//  FORMATE
// Node.event =() => {
//     //operation
// }

//CODE1
//EX1
// let btn = document.querySelector(".btn1");
// btn.onclick =() => {
//     let bdy = document.querySelector("body");
//     bdy.setAttribute("class","body2");
//     console.log("black");
// }

// let btn2 = document.querySelector(".btn2");
// btn2.onclick = () => {
//     let bdy = document.querySelector("body");
//     bdy.setAttribute("class","body1");
//     console.log("orange");
// }

//EX2
// let btn = document.querySelector(".btn1");
// btn.onclick = (evt) => {
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX,evt.clientY);
// };

//CODE2
//[same event pe multiple kam karava sakte hai]
//
// let btn1 = document.querySelector(".btn1");
// btn1.addEventListener("click",() => {
//     console.log("btn1 was clicked");
// })

// btn1.addEventListener("click",() => {
//     console.log("btn1 was clicked - by handler 2");
// })

// const handler3 = () => {
//     console.log("btn1 was clicked - by handler 3");
// }

// btn1.addEventListener("click", handler3)

// btn1.addEventListener("click",() => {
//     console.log("btn1 was clicked - by handler 4");
// })

// btn1.removeEventListener("click", handler3);

//QUES1

//TYPE1
// let modebtn = document.querySelector(".mode");
// let currMode = "light";

// modebtn.addEventListener("click",() => {
//     if (currMode === "light") {
//         currMode = "dark";
//         document.querySelector("body").style.backgroundColor = "black";
//     } else {
//         currMode = "light";
//         document.querySelector("body").style.backgroundColor = "white";
//     }
//     console.log(currMode);
// });

//TYPE2
// let modebtn = document.querySelector(".mode");
// let body = document.querySelector("body");
// let currMode = "light";

// modebtn.addEventListener("click",() => {
//     if (currMode === "light") {
//         currMode = "dark";
//         body.classList.add("dark");
//         body.classList.remove("light");
//     } else {
//         currMode = "light";
//         body.classList.add("light");
//         body.classList.remove("black");
//     }
//     console.log(currMode);
// });


// PRACTICE
// let box = document.querySelector("div");
//EX1

// box.addEventListener("mouseover",() => {
//     let box = document.querySelector("div");
//     box.classList.add("test1");
//     box.classList.remove("test");
//     console.log("mouseover");
// });

// box.addEventListener("mouseout",() => {
//     let box = document.querySelector("div");
//     box.classList.add("test");
//     box.classList.remove("test1");
//     console.log("mouseout");
// });

//EX2

// box.addEventListener("mouseover",event => {
//     event.target.style.backgroundColor =  "violet";
//     event.target.style.color = "white";
//     box.textContent = "Don't click me ";
// })


// box.addEventListener("mouseout",event => {
//     event.target.style.backgroundColor =  "yellow"
//     event.target.style.color = "pink";
//     event.textContent = "click me "
// })

// box.addEventListener("click",event => {
//     event.target.style.backgroundColor =  "red"
//     event.target.style.color = "white";
//     event.textContent = `ohh no!!! \n what u did ! `
// })

//EX3

// box.addEventListener("mouseover",event => {
//     box.style.backgroundColor =  "lightgreen";
//     box.style.color = "red";
//     box.textContent = "Don't click me ";
// })

// box.addEventListener("mouseout",event => {
//     box.style.backgroundColor =  "yellow"
//     box.style.color = "green";
//     box.textContent = "click me"
// })

// box.addEventListener("click",event => {
//     box.style.backgroundColor =  "red"
//     box.style.color = "white";
//     box.textContent = `ohh no!!! \n what u did ! `
// })


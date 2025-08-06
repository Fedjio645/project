//document.getElementById("imh1").textContent=`Hello world`;
//document.getElementById("imp").textContent=`I like chicken`;

/*let firstName = 'bro';
let age ='age';
let student =true;

document.getElementById("p1").textContent=firstName;
document.getElementById('p2').textContent=age;
document.getElementById('p3').textContent=student;*/

/*let userName = window.prompt("What is your user name");
console.log(userName);*/

/*const PI = 3.14;
let raduis;
let circumference;


document.getElementById("mysubmit").onclick=function(){
    raduis = document.getElementById("mytext").value;
    raduis=Number(raduis);
    circumference =2*PI*raduis;

    document.getElementById("myh3").textContent=circumference;
}*/


// counter

/*const decrease = document.getElementById("decreaseBtn");
const reset = document.getElementById("resetBtn");
const increase = document.getElementById("increaseBtn");
const countlabel = document.getElementById("countlabel"); 
let count =0;

increase.onclick=function(){
    count++;
    countlabel.textContent = count;
}
decrease.onclick=function(){
    count--;
    countlabel.textContent=count;
}
reset.onclick=function(){
    count=0
    countlabel.textContent=count;
}*/

//random numbers generator
/*const button=document.getElementById("roll");
const myl1 = document.getElementById("myl1");
const myl2 = document.getElementById("myl2");
const myl3 = document.getElementById("myl3");

const max = 6;
const min = 1;

let randomnum1;
let randomnum2;
let randomnum3;

button.onclick=function(){
    randomnum1 = Math.floor((Math.random()*max)+min);
    randomnum2 = Math.floor((Math.random()*max)+min);
    randomnum3 = Math.floor((Math.random()*max)+min);
    myl1.textContent = randomnum1;
    myl2.textContent = randomnum2;
    myl3.textContent = randomnum3;
}*/

//if else
/*const mytext = document.getElementById("mytext");
const sub = document.getElementById("sub")
const p1 = document.getElementById("p1");
let age;

sub.onclick = function () {
    age = Number(mytext.value);
    if (age >= 100) {
       p1.textContent=`You are to old to enter this site`;
   }
   else if(age==0){
    p1.textContent=`You are a new born`;
   }
   else if(age>=18){
     p1.textContent=`You can enter this site`;
   }
   else if(age<0){
    p1.textContent=`age can not be negative`
   }
   else{
     p1.textContent=`You must be +18`;
   }
}*/

/* checkbtn*/

/*const mycheck =document.getElementById("mycheck");
const visaBtn =document.getElementById("visaBtn");
const masterBtn =document.getElementById("mastercardBtn");
const paypalBtn =document.getElementById("paypalBtn");
const sub =document.getElementById("sub");
const subs =document.getElementById("subs");
const cards =document.getElementById("cards");

sub.onclick=function(){
    if(mycheck.checked){
        subs.textContent=`you have subcribe`;
    }
    else{
        subs.textContent=`you are not subcribe`;
    }
    if(visaBtn.checked){
        cards.textContent=`you have chose the visa card`;
    }
    else if(masterBtn.checked){
       cards.textContent=`you have chose the master card`;
    }
    else if(paypalBtn.checked){
       cards.textContent=`you have chose the paypal`;
    }
    else{
        cards.textContent=`You must chose a card`;
    }
}*/
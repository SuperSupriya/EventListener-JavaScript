let btn = document.querySelector("button");
console.dir(btn);
function sayHello() {
    alert("Hello!");

}
btn.onclick = sayHello;

//for select multiple buttons
let btns = document.querySelectorAll("button");
for(btn of btns) {
    btn.onclick = sayHello;
}
function sayHello() {
    alert("Hello!");
}
//onmouseenter
let btns1 = document.querySelectorAll("button");
for(btn of btns){
    btn.onclick = sayHello;
    btn.onmouseenter = function(){
        console.log("you entered a button");
    };
    function sayHello(){
        alert("Hello!");
    }
}
// addEventListener
let btns2 = document.querySelectorAll("button");
for(btn of btns){
    btn.addEventListener("click", sayHello);
    btn.addEventListener("click", sayName);
}
function sayHello(){
    alert("Hello!");
}
function sayName(){
    alert("Apna College");
}



const change = document.querySelector(".change");
const box1 = document.querySelector(".box1");
const box2 = document.querySelector(".box2");
const box3 = document.querySelector(".box3");
const box4 = document.querySelector(".box4");
const box5 = document.querySelector(".box5");

const content = document.querySelector(".content");
const tepa = document.querySelector(".tepa");
const past = document.querySelector(".past");


box1.addEventListener("click", ()=>{
    change.setAttribute("src", "./imgs/1.png");
});

box2.addEventListener("click", ()=>{
    change.setAttribute("src", "./imgs/2.png");
});

box3.addEventListener("click", ()=>{
    change.setAttribute("src", "./imgs/3.png");
});

box4.addEventListener("click", ()=>{
    change.setAttribute("src", "./imgs/4.png");
});

box5.addEventListener("click", ()=>{
    change.setAttribute("src", "./imgs/5.png");
});

let count = 0;

tepa.addEventListener("click", ()=>{
    count++;
    content.textContent = count;
});

past.addEventListener("click", ()=>{
    if(count > 0){
        count--;
        content.textContent = count;
    }
    else{
        alert("Maxsulot qolmadi")
    }
});
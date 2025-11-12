//Peka
let myH1 = document.querySelector("h1");

//Ändra på värde
myH1.innerText = "DOM-Intro - FEND25";

//Skapa element 
let myH2 = document.createElement("h2");
myH2.innerText = "Javascript 1"
console.log(myH2);

//Placera den i DOM:en

document.body.append(myH2);

// Big & Small boxes

let bigBox = document.querySelector(".big-box:nth-of-type(2)")

bigBox.style.background = "purple";

// Small box
let smallBox = bigBox.querySelector(".small-box:nth-child(2)")

smallBox.style.background = "blue";


// querySelectorAll

let allDivs = document.querySelectorAll("div");

//FEL
// allDivs.style.border = "2px solid green";

//RÄTT
allDivs.forEach((div) => {
    div.style.border = "6px solid green";
})

//Andra sätt att hitta element
// document.getElementById("myId")
// document.getElementsByClassName("small-box");
// document.getElementsByTagName
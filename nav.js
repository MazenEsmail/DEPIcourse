let menubtn =document.querySelector("#menu-icon");
let links =document.querySelector(".navbar");

menubtn.onclick=function(){
    links.classList.toggle("open")
}
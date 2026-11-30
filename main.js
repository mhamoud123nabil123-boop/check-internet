let title=document.querySelector(".title")
let ul=document.querySelector("ul")
let reload=document.querySelector(".reload")


function online() {
    title.textContent="Online Now"
    title.style.color="green"
    ul.classList.add("hidden")
    reload.classList.add("hidden")
}
function offline() {
    title.textContent="Offline Now"
    title.style.color="#666"
    ul.classList.remove("hidden")
    reload.classList.remove("hidden")
}

window.onload=function () {
    if (window.navigator.onLine) {
        online() 
    }
    else{
        offline()
    }
}

window.addEventListener("online",function () {
    online()
})
window.addEventListener("offline",function () {
    offline()
})


reload.onclick=function () {
    window.location.reload()
}
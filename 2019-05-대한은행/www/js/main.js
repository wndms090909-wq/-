//공지사항의 첫번째를 클릭하면 .popup 보여라
let noticeFirst = document.querySelector(".notice-list>li:first-child");
let popup = document.querySelector(".popup")
let closeBtn = document.querySelector(".popup .close-btn");

noticeFirst.addEventListener("click", () => {
    popup.style.display = "block";
})
//.popup .close-btn을 클릭하면 .popup이 사라져라
closeBtn.addEventListener("click", () => {
    popup.style["display"] = "none";
})
//fade-banner
let banners = document.querySelectorAll(".main-slider-list>li");
let current = 0;

function showBanner (id){
    banners.forEach((b,i) => {
        b.classList.remove("active");
    })
    banners[id].classList.add("active");
}

setInterval(()=>{
    current++;
    if(current >= banners.length) current = 0;
    showBanner(current);
}, 2500)



//.tab-menu
let tabMenu = document.querySelectorAll(".tab-menu>li");
let tabList = document.querySelectorAll(".tab-list>div");

tabMenu.forEach((tab, id) => {
    tab.addEventListener("click", () => {
        tabMenu.forEach((t, i) => {
            t.classList.remove("active");
            tabList[i].classList.remove("active");
        })
        tab.classList.add("active");
        tabList[id].classList.add("active");

    })
})

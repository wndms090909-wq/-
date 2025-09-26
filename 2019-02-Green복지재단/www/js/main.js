//공지사항의 첫번째 li를 클릭하면
let noticeFirst = document.querySelector(".notice>li:first-child");
let popup = document.querySelector(".popup-wrap");
let closeBtn = document.querySelector(".popup .close-btn");

console.log(noticeFirst);
//클릭하면
//선택자.addEventListener("이벤트", 할일)
//.popup-wrap이 보이고
noticeFirst.addEventListener("click",function(){
    popup.style.display = "block";
})

//.popup-wrap .close-btn을 클릭하면 .popup-wrap이 사라지고
closeBtn.addEventListener("click", () => {
    popup.style["display"] = "none";
})
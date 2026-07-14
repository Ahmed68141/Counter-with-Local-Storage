let minus = document.getElementById("minus");
let plus = document.getElementById("plus");
let reset = document.getElementById("reset");
let counting = document.querySelector("h1")
let count=0;
let save = localStorage.getItem("countSave");
if (save !== null) {
     count=Number(save);
}

update();
function update() {
    counting.textContent=count;
    counting.style.color=count < 0 ? "red" : "white";
        localStorage.setItem("countSave",count);

}
plus.addEventListener("click",function(){
count++;
update();

});

minus.addEventListener("click",function(){
    count--;
update();


})
 reset.addEventListener("click",function(){
    count=0;
update();
})
 
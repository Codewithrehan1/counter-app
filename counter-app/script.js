const increaseBtn=document.getElementById("increaseBtn");
const decreaseBtn=document.getElementById("decreaseBtn");
const resetBtn=document.getElementById("resetBtn");
const counter=document.getElementById("counter");
let count = 0;
increaseBtn.addEventListener("click",()=>{
  count++;
  counter.textContent = count;
});
decreaseBtn.addEventListener("click",()=>{
    count--;
    counter.textContent = count;
});
resetBtn.addEventListener("click",()=>{
    count = 0;
    counter.textContent = count;
});
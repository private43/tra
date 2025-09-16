// counting days to another event
const countDownDateTime = new Date("Mar 10, 2024 20:00:00").getTime();
const daysValue = document.querySelector("#dayss");
const hoursValue = document.querySelector("#hourss");
const minutesValue = document.querySelector("#minutess");
const secondsValue = document.querySelector("#secondss");
// run this function every 1000 ms or 01 second
let x = setInterval(function () {
 const dateTimeNow = new Date().getTime();
 let difference = countDownDateTime - dateTimeNow;
 // calculating time and assigning values
 daysValue.innerHTML = String(Math.floor(difference / (1000 * 60 * 60 * 24))).padStart(2, '0');
hoursValue.innerHTML = String(Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0');
minutesValue.innerHTML = String(Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
secondsValue.innerHTML = String(Math.floor((difference % (1000 * 60)) / 1000)).padStart(2, '0');
 if (difference < 00) {
 clearInterval(x);
 }
}, 1000);
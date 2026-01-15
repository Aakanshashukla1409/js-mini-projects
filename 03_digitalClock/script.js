const clock = document.querySelector('#clock')


// setInterval(): A built-in JavaScript timer. It repeatedly runs a function after a fixed time gap
// Syntax: setInterval(callbackFunction, timeInMilliseconds)
// Here:callback function → function(){ ... }, time → 1000 ms

setInterval(function(){
    let date = new Date()
    clock.innerHTML = date.toLocaleTimeString();
},1000)
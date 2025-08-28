let timePlacar1 = document.getElementById("time1-placar")
let timePlacar2 = document.getElementById("time2-placar")

let placarTime1 = 0
let placarTime2 = 0

let setTime1 = 0
let setTime2 = 0 

function acrescentarTime1() {
    placarTime1 += 1
    timePlacar1.textContent = placarTime1
    console.log(timePlacar1.textContent)

if (placarTime1 === 25) {
    setTime1++
    document.getElementById("set-time1").textContent = setTime1

    placarTime1 = 0
    timePlacar1.textContent = placarTime1
}
}
function diminuirTime1() {
    placarTime1 -= 1
    timePlacar1.textContent = placarTime1
    console.log(timePlacar1.textContent)
}


function acrescentarTime2() {
    placarTime2 += 1
    timePlacar2.textContent = placarTime2
    console.log(timePlacar2.textContent)

if (placarTime2 === 25) {
    setTime2++
    document.getElementById("set-time2").textContent = setTime2

   placarTime2 = 0
    timePlacar2.textContent = placarTime2
}   
}
function diminuirTime2() {
    placarTime2 -= 1
    timePlacar2.textContent = placarTime2
    console.log(timePlacar2.textContent)
}
function zerar(){
    setTime1 = 0
    document.getElementById("set-time1").textContent = setTime1
    setTime2 = 0
    document.getElementById("set-time2").textContent = setTime2

    placarTime1 = 0
    placarTime2 = 0
    timePlacar1.textContent = 0
    timePlacar2.textContent = 0
}
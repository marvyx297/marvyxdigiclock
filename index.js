const hourEl = document.getElementById("hours")
const minuteEl = document.getElementById("minutes")
const secondEl = document.getElementById("seconds")
const ampmEl = document.getElementById("ampm")
const dateEl = document.getElementById("date")
const monthEl = document.getElementById("month")
const yearEl = document.getElementById("year")

function updateClock() {
    let h = new Date().getHours()
    let m = new Date().getMinutes()
    let s = new Date().getSeconds()  
    let ampm = "AM"
    let mth = new Date().getMonth() + 1
    let dt = new Date().getDate()
    let yr = new Date().getFullYear()


if(h > 12){
    h = h -12
    ampm = "PM"
}

h = (h < 10) ? "0" + h : h
m = (m < 10) ? "0" + m : m
s = (s < 10) ? "0" + s : s

hourEl.innerText = h
minuteEl.innerText = m
secondEl.innerText = s
ampmEl.innerText = ampm
dateEl.innerText = dt
monthEl.innerText = mth
yearEl.innerText = yr
setTimeout(() => {
    updateClock()
}, 1000)
}
updateClock()
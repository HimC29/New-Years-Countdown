const countdown = document.getElementById("countdown");
const title = document.getElementById("title");
const container = document.getElementById("container");
const body = document.getElementById("body");

let nextNewYear = new Date(new Date().getFullYear() + 1, 0, 1, 0, 0, 0);
/*
let now = new Date();
let nextNewYear = new Date(now.getTime() + 5000);
*/
console.log(`Next year: ${nextNewYear}`);

printToDisplay()
const intervalId = setInterval(() => {
    printToDisplay();

}, 1000)

function printToDisplay(){
    const currentTime = new Date();
    console.log(`Current time: ${currentTime}`);

    const timeLeft = Math.ceil((nextNewYear - currentTime) / 100) * 100;
    console.log(`Time left: ${timeLeft}`);

    if(timeLeft <= 0){
        countdown.textContent = "HAPPY NEW YEARS!"
        title.style.display = "none";
        body.style.justifyContent = "center";
        container.style.backgroundColor = "#0b0c27";
        container.style.borderRadius = "50px"
        container.style.padding = "0.5em 0.25em"
        body.style.backgroundImage = 'url(media/bg.jpg)';

        const newP = document.createElement("p");
        newP.textContent = `It's now ${new Date().getFullYear()}!`;
        container.appendChild(newP);

        const audio = new Audio('media/firework.mp3');
        audio.play();

        return clearInterval(intervalId);
    }

    let sec = Math.floor(timeLeft / 1000) % 60;
    let min = Math.floor(timeLeft / 1000 / 60) % 60;
    let h   = Math.floor(timeLeft / 1000 / 60 / 60) % 24;
    let day = Math.floor(timeLeft / 1000 / 60 / 60 / 24);

    sec = sec >= 10 ? sec : "0" + sec
    min = min >= 10 ? min : "0" + min
    h   = h   >= 10 ? h   : "0" + h
    day = day >= 10 ? day : "0" + day
    
    let formatted;
    if(day == "00"){
        formatted = `${h}:${min}:${sec}`;
        if(h == "00"){
            formatted = `${min}:${sec}`;
            if(min == "00"){
                formatted = sec;
            }
        }
    }
    else{
        formatted = `${day}:${h}:${min}:${sec}`;
    }

    countdown.textContent = formatted;
}


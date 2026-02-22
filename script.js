let clock= document.getElementsByClassName('clock')[0];
let colon = clock.getElementsByClassName('colon');
let timezone = "Asia/Kolkata";
function update(){
    let time = new Date();
    let options = {
        timeZone: timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    };
    let timeParts = new Intl.DateTimeFormat('en-GB', options).formatToParts(time);
    
    document.getElementById('hour').innerText = timeParts.find(p => p.type === 'hour').value;
    document.getElementById('minutes').innerText = timeParts.find(p => p.type === 'minute').value;
    document.getElementById('seconds').innerText = timeParts.find(p => p.type === 'second').value;
}
function getlocation(){
    timezone = document.getElementById('location').value;
    document.getElementsByClassName('timezone')[0].innerHTML = `<h5>Time Zone is :${timezone}</h5>`;
    update();
}

let blink = 0;
function blinking(){
    if (blink==0) {
        clock.style.border = '0.5vh rgb(74, 223, 228) dashed';
        for (let c of colon) {
            c.style.opacity = '1';
        }
    }
    else{ 
        clock.style.border = '0.5vh rgb(7, 7, 7) dashed'
        for (let c of colon) {
            c.style.opacity = '0';
        }
        }
    blink++;
    blink %= 2;
}
setInterval(() => {
    blinking()
}, 500);
setInterval(() => {
    update()
}, 1000);
getlocation();
blinking();


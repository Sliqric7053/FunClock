const secondHand = document.querySelector('.second-hand');
const minHand = document.querySelector('.min-hand');
const hourHand = document.querySelector('.hour-hand');

const secondFace = document.querySelector('.second-face');
const minFace = document.querySelector('.min-face');
const hourFace = document.querySelector('.hour-face');

const angles = new Map();

function rotateHand(hand, angle) {
    const previous = angles.get(hand);
    // Keep an equivalent angle near the previous one, so the CSS transition
    // crosses twelve by moving forward a fraction, not by jumping backward.
    if (previous !== undefined) angle += 360 * Math.round((previous - angle) / 360);
    angles.set(hand, angle);
    hand.style.transform = `rotate(${angle}deg)`;
}

function setDate() {
    const now = new Date();
    
    // seconds hand
    const seconds = now.getSeconds();
    const secondsDeg = ((seconds / 60) * 360) + 90; // seconds/60*360 for 100% based and +90 to offset for starting the hand at 12 o clock (i.e. transform: rotate(90deg))
    
    if (secondFace) secondFace.textContent = seconds;
    rotateHand(secondHand, secondsDeg);

    // minutes hand
    const mins = now.getMinutes();
    const minsDeg = (((mins + seconds / 60) / 60) * 360) + 90;

    if (minFace) minFace.textContent = mins;
    rotateHand(minHand, minsDeg);

    // hour hand
    const hours = now.getHours();
    const hoursDeg = ((((hours % 12) + mins / 60 + seconds / 3600) / 12) * 360) + 90;

    if (hourFace) hourFace.textContent = hours;
    rotateHand(hourHand, hoursDeg);
}

setDate();
setInterval(setDate, 1000);
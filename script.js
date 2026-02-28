// Get elements
const loginForm = document.getElementById("loginForm");
const loginCard = document.getElementById("loginCard");
const countdownPage = document.getElementById("countdownPage");
const surprise = document.getElementById("surpriseContent");
const nextPage = document.getElementById("nextPage");
const errorMsg = document.getElementById("errorMsg");
const topGreeting = document.getElementById("topGreeting");
const timerEl = document.getElementById("timer");
const goNextBtn = document.getElementById("goNextBtn");
const music = document.getElementById("bgMusic");

// 🇩🇪 March 3, 2026 at 00:00 Germany time (CET = UTC+1)
const birthdayTime = new Date("2026-03-03T00:00:00+01:00").getTime();


// ===============================
// 🔊 iPhone Audio Unlock Fix
// ===============================
function unlockAudio() {
    music.play().then(() => {
        music.pause();
        music.currentTime = 0;
    }).catch(() => {});
}
document.addEventListener("touchstart", unlockAudio, { once: true });


// ===============================
// 🔐 Login Submit
// ===============================
loginForm.addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("username").value;
    const passwordValue = document.getElementById("password").value;

    if(passwordValue === "Golo molo"){

        music.play().catch(err => console.log("Playback failed:", err));

        loginCard.style.display = "none";
        topGreeting.innerText = `GET READY, ${name.toUpperCase()}! 🎈`;
        topGreeting.style.display = "block";

        countdownPage.style.display = "block";
        startCountdown();

    } else {
        errorMsg.innerText = "Wrong key! Try again 🎈";
    }
});


// ===============================
// ⏳ Countdown Function (DAYS / HOURS / MINUTES / SECONDS)
// ===============================
function startCountdown(){

    const interval = setInterval(function(){

        const now = new Date().getTime();
        const distance = birthdayTime - now;

        if(distance <= 0){
            clearInterval(interval);
            countdownPage.style.display = "none";
            topGreeting.innerText = "🎉 HAPPY BIRTHDAY AFIA 🎉";
            surprise.style.display = "block";
            surprise.style.opacity = 1;
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // ✅ Display all in one line
        timerEl.innerHTML = `
            <span>${days}d</span> :
            <span>${hours}h</span> :
            <span>${minutes}m</span> :
            <span>${seconds}s</span>
        `;

    }, 1000);
}
// ===============================
// 🕯 Candle Click Interaction
// ===============================
const candle = document.querySelector('.candle');
const flame = document.querySelector('.flame');

candle.addEventListener('click', () => {

    flame.style.boxShadow = '0 0 40px rgba(255,255,100,1), 0 0 30px rgba(255,200,0,0.8)';
    flame.style.background = 'yellow';

    for(let i=0; i<6; i++){
        const sparkle = document.createElement('div');
        sparkle.className = 'candle-sparkle';

        const x = (Math.random()*40 - 20) + 'px';
        const y = (Math.random()*-40) + 'px';

        sparkle.style.setProperty('--x', x);
        sparkle.style.setProperty('--y', y);
        sparkle.style.left = '50%';
        sparkle.style.top = '-10px';

        candle.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 800);
    }

    setTimeout(() => {
        flame.style.boxShadow = '0 0 20px rgba(255,140,0,0.7)';
        flame.style.background = 'orange';
    }, 500);
});


// ===============================
// ➡ Manual Next Page Button
// ===============================
goNextBtn.addEventListener("click", function(){

    surprise.classList.add("fade-slide");

    setTimeout(() => {
        surprise.style.display = "none";
        nextPage.classList.add("show");
    }, 1000);
});